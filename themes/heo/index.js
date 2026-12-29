import { hasEnabledComments } from '@/lib/utils/comments'
/**
 *   HEO 主题说明
 *  > 主题设计者 [张洪](https://zhheo.com/)
 *  > 主题开发者 [tangly1024](https://github.com/tangly1024)
 *  1. 开启方式 在blog.config.js 将主题配置为 `HEO`
 *  2. 更多说明参考此[文档](https://docs.tangly1024.com/article/notionnext-heo)
 */

import Comment from '@/components/Comment'
import { AdSlot } from '@/components/GoogleAdsense'
import LazyImage from '@/components/LazyImage'
import LoadingCover from '@/components/LoadingCover'
import { searchTerm } from '@/lib/utils/postSearch'
import NotionPage from '@/components/NotionPage'
import ShareBar from '@/components/ShareBar'
import WWAds from '@/components/WWAds'
import { siteConfig } from '@/lib/config'
import { useGlobal } from '@/lib/global'
import { isBrowser } from '@/lib/utils'
import SmartLink from '@/components/SmartLink'
import { useRouter } from 'next/router'
import { useEffect } from 'react'
import BlogPostArchive from './components/BlogPostArchive'
import BlogPostListPage from './components/BlogPostListPage'
import BlogPostListScroll from './components/BlogPostListScroll'
import CategoryBar from './components/CategoryBar'
import Footer from './components/Footer'
import Header from './components/Header'
import Hero from './components/Hero'
import { NoticeBar } from './components/NoticeBar'
import LatestPostsGroup from './components/LatestPostsGroup'
import PostAdjacent from './components/PostAdjacent'
import PostCopyright from './components/PostCopyright'
import PostHeader from './components/PostHeader'
import { PostLock } from './components/PostLock'
import PostRecommend from './components/PostRecommend'
import SearchNav from './components/SearchNav'
import SideRight from './components/SideRight'
import CONFIG from './config'
import { Style } from './style'
import articleStyles from './components/Article.module.css'
import AISummary from '@/components/AISummary'
import ArticleExpirationNotice from '@/components/ArticleExpirationNotice'

/**
 * 基础布局 采用上中下布局，移动端使用顶部侧边导航栏
 * @param props
 * @returns {JSX.Element}
 * @constructor
 */
const LayoutBase = ({ children, ...props }) => {
  const { locale } = useGlobal()
  // Slug pages resolve their lock state in useProtectedPost after _app renders.
  // Render that frame inside LayoutSlug so its title, outline and body stay in sync.
  const slug = props.post && !props.postUnlockUnavailable
  return (
    <div
      id='theme-heo'
      className={`${siteConfig('FONT_STYLE')} min-h-screen flex flex-col`}
    >
      <Style />
      <a className='heo-skip' href='#wrapper-outer'>
        {locale.COMMON.START_READING}
      </a>
      {slug ? (
        children
      ) : (
        <PageFrame {...props} lock={!!props.post?.password}>
          {children}
        </PageFrame>
      )}
      <Footer />
      {siteConfig('HEO_LOADING_COVER', false, CONFIG) && <LoadingCover />}
    </div>
  )
}

function PageFrame({ children, slotTop, className, ...props }) {
  const { post, lock } = props
  const { fullWidth, locale } = useGlobal()
  const router = useRouter()
  const home = router.route === '/'
  const sidebar = router.route !== '/404' && !fullWidth
  const reverse = siteConfig('HEO_HERO_BODY_REVERSE', false, CONFIG)
  // The Notion renderer provides its own main landmark on unlocked articles.
  const Container = post && !lock ? 'div' : 'main'

  return (
    <>
      <Header {...props} />
      {home && (
        <>
          <NoticeBar />
          <Hero {...props} />
        </>
      )}
      {!fullWidth && post && <PostHeader {...props} locale={locale} />}
      <Container
        id='wrapper-outer'
        tabIndex={-1}
        className={`heo-shell flex-grow ${post ? 'heo-reader' : ''} ${fullWidth ? 'heo-wide' : ''}`}
      >
        <div
          id='container-inner'
          className={`flex ${reverse ? 'flex-row-reverse' : ''}`}
        >
          <div className={`min-w-0 flex-1 ${className || ''}`}>
            {slotTop}
            {children}
          </div>
          {sidebar && <SideRight {...props} />}
        </div>
      </Container>
    </>
  )
}

function PostList(props) {
  const List =
    siteConfig('POST_LIST_STYLE') === 'page'
      ? BlogPostListPage
      : BlogPostListScroll
  return (
    <List key={props.currentSearch || props.category || props.tag} {...props} />
  )
}

const LayoutIndex = props => (
  <div id='post-outer-wrapper'>
    <CategoryBar {...props} />
    <PostList {...props} />
  </div>
)

const LayoutPostList = props => {
  const { locale } = useGlobal()
  const { query } = useRouter()
  return (
    <div>
      <h1 className='heo-page-title'>
        {props.tag || query.tag ? (
          <>#{props.tag || query.tag}</>
        ) : (
          props.category || query.category || locale.COMMON.ARTICLE_LIST
        )}
      </h1>
      <LayoutIndex {...props} />
    </div>
  )
}

/**
 * 搜索
 * @param {*} props
 * @returns
 */
const LayoutSearch = props => {
  const router = useRouter()
  const { locale } = useGlobal()
  const currentSearch = searchTerm(
    props.keyword || router.query?.keyword || router.query?.s
  )
  const Results = router.route === '/search' ? BlogPostListScroll : PostList
  return (
    <div id='post-outer-wrapper'>
      <h1 className='heo-page-title'>{locale.SEARCH.ARTICLES}</h1>
      <SearchNav {...props} currentSearch={currentSearch} />
      {currentSearch &&
        (router.isFallback ? (
          <p role='status'>{locale.COMMON.LOADING}</p>
        ) : (
          <div id='posts-wrapper'>
            <p
              className='mb-4 break-words text-[var(--heo-muted)]'
              role='status'
            >
              “{currentSearch}” · {props.postCount || 0}{' '}
              {locale.COMMON.RESULT_OF_SEARCH}
            </p>
            <Results
              key={currentSearch}
              {...props}
              currentSearch={currentSearch}
            />
          </div>
        ))}
    </div>
  )
}

/**
 * 归档
 * @param {*} props
 * @returns
 */
const LayoutArchive = props => {
  const { archivePosts } = props
  const { locale } = useGlobal()

  // 归档页顶部显示条，如果是默认归档则不显示。分类详情页显示分类列表，标签详情页显示当前标签

  return (
    <div className='heo-archive'>
      <h1 className='heo-page-title'>{locale.NAV.ARCHIVE}</h1>
      {/* 文章分类条 */}
      <CategoryBar {...props} border={false} />

      <div>
        {Object.keys(archivePosts || {}).map(archiveTitle => (
          <BlogPostArchive
            key={archiveTitle}
            posts={archivePosts[archiveTitle]}
            archiveTitle={archiveTitle}
            siteInfo={props.siteInfo}
          />
        ))}
      </div>
    </div>
  )
}

/**
 * 文章详情
 * @param {*} props
 * @returns
 */
const LayoutSlug = props => {
  const { post, lock, validPassword } = props
  const { locale, fullWidth } = useGlobal()

  const commentEnable =
    post?.comment !== 'Hide' && hasEnabledComments(siteConfig)

  const router = useRouter()
  const waiting404 = siteConfig('POST_WAITING_TIME_FOR_404') * 1000
  useEffect(() => {
    // 404
    if (!post) {
      const timer = setTimeout(() => {
        if (isBrowser) {
          const article = document.querySelector(
            '#article-wrapper #notion-article'
          )
          if (!article) {
            router.push('/404').then(() => {
              console.warn('找不到页面', router.asPath)
            })
          }
        }
      }, waiting404)
      return () => clearTimeout(timer)
    }
  }, [post, router, waiting404])
  if (!post) return null
  return (
    <PageFrame {...props}>
      <div
        className={`article ${articleStyles.article} ${fullWidth ? articleStyles.wide : ''}`}
      >
        {/* 文章锁 */}
        {fullWidth && <h1 className='sr-only'>{post.title}</h1>}
        {lock && (
          <PostLock validPassword={validPassword} unlocking={props.unlocking} />
        )}

        {!lock && (
          <div className='mx-auto w-full'>
            {/* 文章主体 */}
            <article id='article-wrapper'>
              {/* Notion文章主体 */}
              <div className={articleStyles.prose}>
                <ArticleExpirationNotice post={post} />
                <AISummary aiSummary={post.aiSummary} />
                <WWAds orientation='horizontal' className='w-full' />
                <NotionPage post={post} />
                <WWAds orientation='horizontal' className='w-full' />
              </div>

              {/* 上一篇\下一篇文章 */}
              <PostAdjacent {...props} />

              {/* 分享 */}
              <ShareBar post={post} />
              {post?.type === 'Post' && (
                <div className='px-5'>
                  {/* 版权 */}
                  <PostCopyright {...props} />
                  {/* 文章推荐 */}
                  <PostRecommend {...props} />
                </div>
              )}
            </article>

            {/* 评论区 */}
            {!fullWidth && commentEnable && (
              <div>
                <hr className='my-4 border-dashed' />
                {/* 评论区上方广告 */}
                <div className='py-2'>
                  <AdSlot />
                </div>
                {/* 评论互动 */}
                <div className='duration-200 overflow-x-auto px-5'>
                  <div className='text-2xl dark:text-white'>
                    <i className='fas fa-comment mr-1' />
                    {locale.COMMON.COMMENTS}
                  </div>
                  <Comment frontMatter={post} className='' />
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </PageFrame>
  )
}

/**
 * 404
 * @param {*} props
 * @returns
 */
const Layout404 = props => {
  const { locale } = useGlobal()
  return (
    <div id='error-wrapper' className='mx-auto max-w-4xl'>
      <div className='flex flex-col md:flex-row items-center justify-center gap-8 p-6 bg-[var(--heo-surface)] rounded-3xl border border-[var(--heo-line)]'>
        <LazyImage
          alt=''
          className='max-h-56 md:max-h-72 object-contain max-w-full md:max-w-[48%]'
          src='https://bu.dusays.com/2023/03/03/6401a7906aa4a.gif'
        />
        <div className='text-center'>
          <h1 className='font-bold text-6xl md:text-8xl'>404</h1>
          <p className='my-4'>{locale.NAV.PAGE_NOT_FOUND}</p>
          <div className='flex flex-wrap justify-center gap-3'>
            <SmartLink
              className='rounded-xl px-5 py-3 bg-[var(--heo-action)] text-white'
              href='/search'
            >
              {locale.SEARCH.ARTICLES}
            </SmartLink>
            <SmartLink
              className='rounded-xl px-5 py-3 bg-[var(--heo-subtle)] text-[var(--heo-ink-accent)]'
              href='/'
            >
              {locale.NAV.INDEX}
            </SmartLink>
          </div>
        </div>
      </div>
      <div className='mt-8'>
        <LatestPostsGroup {...props} />
      </div>
    </div>
  )
}

function TopicIndex({ name, items, path }) {
  return (
    <section id={path + '-outer-wrapper'}>
      <h1 className='heo-page-title'>{name}</h1>
      <ul className='heo-topics'>
        {items?.map(item => (
          <li key={item.name}>
            <SmartLink href={`/${path}/${encodeURIComponent(item.name)}`}>
              <i
                aria-hidden='true'
                className={path === 'tag' ? 'fas fa-hashtag' : 'far fa-folder'}
              />
              {item.name}
              <span>{item.count}</span>
            </SmartLink>
          </li>
        ))}
      </ul>
    </section>
  )
}

const LayoutCategoryIndex = ({ categoryOptions }) => {
  const { locale } = useGlobal()
  return (
    <TopicIndex
      name={locale.COMMON.CATEGORY}
      path='category'
      items={categoryOptions}
    />
  )
}

const LayoutTagIndex = ({ tagOptions }) => {
  const { locale } = useGlobal()
  return <TopicIndex name={locale.COMMON.TAGS} path='tag' items={tagOptions} />
}

export {
  Layout404,
  LayoutArchive,
  LayoutBase,
  LayoutCategoryIndex,
  LayoutIndex,
  LayoutPostList,
  LayoutSearch,
  LayoutSlug,
  LayoutTagIndex,
  CONFIG as THEME_CONFIG
}
