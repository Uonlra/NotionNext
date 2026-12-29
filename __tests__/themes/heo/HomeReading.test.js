import { fireEvent, render, screen, within } from '@testing-library/react'
import { useRouter } from 'next/router'
import { siteConfig } from '@/lib/config'
import Hero from '@/themes/heo/components/Hero'
import BlogPostCard from '@/themes/heo/components/BlogPostCard'
import BlogPostListScroll from '@/themes/heo/components/BlogPostListScroll'
import PaginationNumber from '@/themes/heo/components/PaginationNumber'
import SearchInput from '@/themes/heo/components/SearchInput'
import PostAdjacent from '@/themes/heo/components/PostAdjacent'
import { getFeaturedPosts, postHref } from '@/themes/heo/components/postLinks'

jest.mock('next/router', () => ({ useRouter: jest.fn() }))
jest.mock('@/lib/config', () => ({ siteConfig: jest.fn() }))
jest.mock('@/lib/global', () => ({
  useGlobal: () => ({ locale: require('@/lib/lang/zh-CN').default })
}))
jest.mock(
  '@/components/LazyImage',
  () =>
    function MockCover({ src }) {
      return <span data-testid='cover'>{src}</span>
    }
)
jest.mock(
  '@/components/SmartLink',
  () =>
    function MockLink({ children, ...props }) {
      return <a {...props}>{children}</a>
    }
)

const push = jest.fn()
const first = Object.freeze({
  id: 'a',
  slug: 'note/a',
  title: '笔记 [CSS]',
  lastEditedDate: 30
})
const second = Object.freeze({
  id: 'b',
  href: '/custom/b',
  title: '第二篇',
  lastEditedDate: 40
})
const posts = Object.freeze([first, second])

beforeEach(() => {
  useRouter.mockReturnValue({ push, asPath: '/', query: {} })
  siteConfig.mockImplementation(
    (key, fallback, config) => config?.[key] ?? fallback
  )
})

it('honors custom paths and falls back to recent posts without reordering the feed', () => {
  expect(postHref(second, '/blog')).toBe('/custom/b')
  expect(postHref(first, '/blog/')).toBe('/blog/note/a')
  expect(postHref({})).toBeNull()
  expect(getFeaturedPosts({ posts }, '推荐', true)).toEqual([second, first])
  expect(posts[0]).toBe(first)
  expect(
    getFeaturedPosts({ posts: [first, { ...second, tags: ['推荐'] }] }, '推荐')
  ).toHaveLength(1)
})

it('supports manual featured navigation and skips sample tag shortcuts missing from Notion', () => {
  const { container } = render(
    <Hero
      posts={posts}
      siteInfo={{ pageCover: '/existing.jpg' }}
      tagOptions={[]}
    />
  )
  const region = screen.getByRole('region', { name: '推荐文章' })
  expect(container.querySelectorAll('h1')).toHaveLength(1)
  expect(container.querySelectorAll('img[fetchpriority="high"]')).toHaveLength(
    1
  )
  expect(screen.queryByText('必看精选')).toBeNull()
  fireEvent.click(within(region).getByRole('button', { name: '下一篇' }))
  expect(within(region).getByRole('link')).toHaveAttribute('href', '/note/a')
  fireEvent.click(within(region).getByRole('button', { name: '上一篇' }))
  expect(within(region).getByRole('link')).toHaveAttribute(
    'href',
    'https://csdiy.wiki/'
  )
})

it('renders a single article, literal highlights and escaped links without modifying the source cover', () => {
  const item = Object.freeze({
    ...first,
    category: 'C#',
    tags: ['a/b'],
    summary: 'CSS 速记'
  })
  const { container } = render(
    <BlogPostCard
      post={item}
      siteInfo={{ pageCover: '/fallback.jpg' }}
      currentSearch='[css]'
    />
  )
  expect(screen.getByRole('article')).toBeVisible()
  expect(screen.getByTestId('cover')).toHaveTextContent('/fallback.jpg')
  expect(container.querySelector('mark')).toHaveTextContent('[CSS]')
  expect(screen.getByRole('link', { name: 'C#' })).toHaveAttribute(
    'href',
    '/category/C%23'
  )
  expect(screen.getByRole('link', { name: '#a/b' })).toHaveAttribute(
    'href',
    '/tag/a%2Fb'
  )
  expect(item).not.toHaveProperty('pageCoverThumbnail')
  expect(container.querySelector('main')).toBeNull()
})

it('keeps a manual load-more fallback and supports single neighbors', () => {
  siteConfig.mockImplementation((key, fallback, config) =>
    key === 'POSTS_PER_PAGE' ? 1 : (config?.[key] ?? fallback)
  )
  render(
    <>
      <BlogPostListScroll posts={posts} />
      <PostAdjacent post={first} next={second} />
    </>
  )
  expect(screen.getAllByRole('article')).toHaveLength(1)
  fireEvent.click(screen.getByRole('button', { name: '更多' }))
  expect(screen.getAllByRole('article')).toHaveLength(2)
  expect(screen.getByRole('link', { name: /下一篇/ })).toHaveAttribute(
    'href',
    '/custom/b'
  )
})

it('links back to the actual first page from a filtered listing and accepts numeric input', () => {
  useRouter.mockReturnValue({ asPath: '/tag/C%23/page/2?theme=heo', push })
  const { container } = render(<PaginationNumber page='2' totalPage={9} />)
  expect(screen.getByRole('link', { name: '上页' })).toHaveAttribute(
    'href',
    '/tag/C%23'
  )
  expect(screen.getByRole('link', { name: '2' })).toHaveAttribute(
    'aria-current',
    'page'
  )
  fireEvent.change(screen.getByRole('spinbutton'), { target: { value: '1' } })
  fireEvent.submit(container.querySelector('form'))
  expect(push).toHaveBeenCalledWith('/tag/C%23')
})

it('does not submit during composition and preserves punctuation in search routes', async () => {
  const { rerender } = render(<SearchInput currentSearch='CSS' />)
  const input = screen.getByRole('searchbox')
  fireEvent.compositionStart(input)
  fireEvent.submit(screen.getByRole('search'))
  expect(push).not.toHaveBeenCalled()
  fireEvent.compositionEnd(input)
  fireEvent.change(input, { target: { value: '  C# / ?  ' } })
  fireEvent.submit(screen.getByRole('search'))
  expect(push).toHaveBeenCalledWith('/search/C%23%20%2F%20%3F')
  rerender(<SearchInput currentSearch='新词' />)
  expect(await screen.findByRole('searchbox')).toHaveValue('新词')
})
