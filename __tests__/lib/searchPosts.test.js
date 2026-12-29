import { getDataFromCache } from '@/lib/cache/cache_manager'
import { fetchGlobalAllData } from '@/lib/db/SiteDataApi'
import { getSearchProps, searchPosts } from '@/lib/db/searchPosts'
import { matchesPost, searchTerm } from '@/lib/utils/postSearch'

jest.mock('@/lib/cache/cache_manager', () => ({ getDataFromCache: jest.fn() }))
jest.mock('@/lib/config', () => ({
  siteConfig: (key, fallback, config) => config?.[key] ?? fallback
}))
jest.mock('@/lib/db/SiteDataApi', () => ({ fetchGlobalAllData: jest.fn() }))
jest.mock('@/lib/db/notion/getPostBlocks', () => ({
  getPageBlockCacheKey: id => id
}))

const post = Object.freeze({
  id: 'page',
  type: 'Post',
  status: 'Published',
  title: '图形开发入门',
  tags: ['Three.js'],
  category: '学习笔记'
})
const text = (id, parent, value) => ({
  value: {
    id,
    parent_id: parent,
    type: 'text',
    properties: { title: [[value]] }
  }
})

it('handles multi-select and plain string metadata and repeated query params', () => {
  expect(searchTerm(['  学习  ', 'ignored'])).toBe('学习')
  expect(matchesPost(post, '学习')).toBe(true)
  expect(matchesPost({ ...post, category: ['编程'] }, '编程')).toBe(true)
  expect(matchesPost(post, 'THREE.js')).toBe(true)
  expect(matchesPost(post, 'undefined')).toBe(false)
})

it('matches literal multi-character body text and returns a short excerpt without touching cached blocks', async () => {
  const map = {
    block: {
      page: { value: { type: 'page', content: ['line'] } },
      line: text(
        'line',
        'page',
        '前'.repeat(80) + '一次绘制 [GPU]' + '后'.repeat(160)
      )
    }
  }
  getDataFromCache.mockResolvedValue(map)
  const hits = await searchPosts([post], '绘制 [gpu]')
  expect(hits).toHaveLength(1)
  expect(hits[0].results[0]).toContain('一次绘制 [GPU]')
  expect(hits[0].results[0].length).toBeLessThan(130)
  expect(post).not.toHaveProperty('results')
  expect(map.block.page.value.content).toEqual(['line'])
  expect(getDataFromCache).toHaveBeenCalledWith('page', true)
})

it('never returns cached text or private metadata for a protected page, including nested blocks', async () => {
  const protectedPost = {
    ...post,
    id: 'hidden',
    password: 'protected',
    results: ['保密内容']
  }
  const pages = [post, protectedPost, { ...post, id: 'draft', status: 'Draft' }]
  getDataFromCache.mockResolvedValue({
    block: {
      page: { value: { type: 'page', content: ['hidden', 'line'] } },
      hidden: { value: { type: 'page', content: ['line'] } },
      line: text('line', 'hidden', '保密内容')
    }
  })
  expect(await searchPosts(pages, '保密内容')).toEqual([])
  expect(getDataFromCache).toHaveBeenCalledTimes(1)
  const hits = await searchPosts(pages, '入门')
  expect(hits).toHaveLength(2)
  expect(hits[1]).not.toHaveProperty('results')
  expect(hits[1].password).toBe('protected')
})

it('uses the same matches on subsequent pages, scroll mode and cache misses', async () => {
  const list = [
    { ...post, id: 'first' },
    post,
    { ...post, id: 'miss', tags: [] }
  ]
  const data = { allPages: list, NOTION_CONFIG: { POSTS_PER_PAGE: 1 } }
  getDataFromCache.mockResolvedValue(null)
  fetchGlobalAllData.mockResolvedValue(data)
  const run = page =>
    getSearchProps({
      params: { keyword: '  THREE.JS ', page },
      locale: 'zh-CN'
    })
  const first = await run()
  const second = await run('2')
  expect(first.props.postCount).toBe(2)
  expect(first.props.posts).toEqual([list[0]])
  expect(second.props.posts).toEqual([post])
  expect(data.allPages).toHaveLength(3)
  data.NOTION_CONFIG.POST_LIST_STYLE = 'scroll'
  expect((await run()).props.posts).toHaveLength(2)
  expect(await run('0')).toEqual({ notFound: true })
})
