import BLOG from '@/blog.config'
import { getDataFromCache } from '@/lib/cache/cache_manager'
import { siteConfig } from '@/lib/config'
import { fetchGlobalAllData } from '@/lib/db/SiteDataApi'
import { getPageContentText } from '@/lib/db/notion/getPageContentText'
import { getPageBlockCacheKey } from '@/lib/db/notion/getPostBlocks'
import { matchesPost, searchTerm } from '@/lib/utils/postSearch'
import {
  getPublicPostBlockMap,
  normalizePostId,
  redactPost
} from '@/lib/utils/publicPost'

/** Search cached public text only. A cache miss should never trigger a Notion request. */
export async function searchPosts(pages, keyword) {
  const posts = []
  if (!keyword) return posts
  const term = keyword.toLowerCase()
  for (const post of pages) {
    if (post.type !== 'Post' || post.status !== 'Published') continue
    if (matchesPost(post, term)) {
      posts.push(redactPost(post))
      continue
    }
    if (post.password) continue

    const key = getPageBlockCacheKey(post.id, post.lastEditedDate)
    const cached = await getDataFromCache(key, true)
    if (!cached?.block) continue
    const map = getPublicPostBlockMap(post, cached, pages)
    const id = Object.keys(map.block).find(
      id => normalizePostId(id) === normalizePostId(post.id)
    )
    const content = map.block[id]?.value?.content || post.content
    const text = getPageContentText({ ...post, content }, map)
    const index = text.toLowerCase().indexOf(term)
    if (index < 0) continue

    // The renderer expects an array of excerpts, never a complete block map.
    const start = Math.max(0, index - 24)
    const end = index + term.length + 80
    const excerpt =
      (start ? '…' : '') +
      text.slice(start, end) +
      (end < text.length ? '…' : '')
    posts.push({ ...post, results: [excerpt] })
  }
  return posts
}

export async function getSearchProps({ params, locale }) {
  const keyword = searchTerm(params.keyword)
  const page = Number(params.page || 1)
  if (!keyword || !Number.isSafeInteger(page) || page < 1)
    return { notFound: true }

  const { allPages, ...props } = await fetchGlobalAllData({
    from: 'search-props',
    locale
  })
  const matches = await searchPosts(allPages || [], keyword)
  const pageSize =
    Number(siteConfig('POSTS_PER_PAGE', 12, props.NOTION_CONFIG)) || 12
  const scroll =
    siteConfig('POST_LIST_STYLE', 'page', props.NOTION_CONFIG) === 'scroll'
  props.posts =
    scroll && !params.page
      ? matches
      : matches.slice((page - 1) * pageSize, page * pageSize)
  props.postCount = matches.length
  props.keyword = keyword
  if (params.page) props.page = params.page
  return {
    props,
    revalidate: process.env.EXPORT
      ? undefined
      : siteConfig(
          'NEXT_REVALIDATE_SECOND',
          BLOG.NEXT_REVALIDATE_SECOND,
          props.NOTION_CONFIG
        )
  }
}
