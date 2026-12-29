import LazyImage from '@/components/LazyImage'
import SmartLink from '@/components/SmartLink'
import { siteConfig } from '@/lib/config'
import CONFIG from '../config'
import NotionIcon from './NotionIcon'
import { postHref } from './postLinks'
import styles from './Posts.module.css'

function Highlight({ text, keyword }) {
  if (!keyword || typeof text !== 'string') return text
  const index = text.toLowerCase().indexOf(keyword.toLowerCase())
  if (index < 0) return text
  const end = index + keyword.length
  return (
    <>
      {text.slice(0, index)}
      <mark>{text.slice(index, end)}</mark>
      {text.slice(end)}
    </>
  )
}

export function BlogPostGrid({ posts, siteInfo, showSummary, currentSearch }) {
  const twoColumns = siteConfig('HEO_HOME_POST_TWO_COLS', true, CONFIG)
  return (
    <div className={styles.grid} data-columns={twoColumns ? 2 : 1}>
      {posts.map(post => (
        <BlogPostCard
          key={post.id || post.slug}
          post={post}
          currentSearch={currentSearch}
          showSummary={showSummary}
          siteInfo={siteInfo}
        />
      ))}
    </div>
  )
}

export default function BlogPostCard({
  post,
  currentSearch,
  showSummary = siteConfig('HEO_POST_LIST_SUMMARY', true, CONFIG),
  siteInfo
}) {
  const href = postHref(post, siteConfig('SUB_PATH', ''))
  if (!href) return null
  const cover =
    post.pageCoverThumbnail ||
    (siteConfig('HEO_POST_LIST_COVER_DEFAULT', true, CONFIG) &&
      siteInfo?.pageCover)
  const showCover =
    cover &&
    siteConfig('HEO_POST_LIST_COVER', true, CONFIG) &&
    !(siteConfig('HEO_POST_LIST_PREVIEW', false, CONFIG) && post.blockMap)
  const excerpt = (currentSearch && post.results?.[0]) || post.summary
  const day = post.publishDay || post.lastEditedDay
  const tags = post.tagItems || post.tags?.map(name => ({ name })) || []
  return (
    <article className={styles.card}>
      {showCover && (
        <div
          className={styles.media}
          data-zoom={siteConfig(
            'HEO_POST_LIST_COVER_HOVER_ENLARGE',
            false,
            CONFIG
          )}
        >
          <LazyImage src={cover} alt='' className={styles.image} />
        </div>
      )}
      <div className={styles.body}>
        <div className={styles.meta}>
          {post.category && (
            <SmartLink href={`/category/${encodeURIComponent(post.category)}`}>
              <i className='far fa-folder' aria-hidden='true' />{' '}
              <Highlight text={post.category} keyword={currentSearch} />
            </SmartLink>
          )}
          {day && <time>{day}</time>}
        </div>
        <h2>
          <SmartLink href={href} className={styles.title}>
            {siteConfig('POST_TITLE_ICON') && (
              <NotionIcon
                icon={post.pageIcon}
                className='inline-block w-5 h-5 mr-1.5 align-middle'
              />
            )}
            <Highlight text={post.title} keyword={currentSearch} />
          </SmartLink>
        </h2>
        {(showSummary || currentSearch) && excerpt && (
          <p>
            <Highlight text={excerpt} keyword={currentSearch} />
          </p>
        )}
        {tags.length > 0 && (
          <div className={styles.tags}>
            {tags.map(tag => (
              <SmartLink
                key={tag.name}
                href={`/tag/${encodeURIComponent(tag.name)}`}
              >
                #<Highlight text={tag.name} keyword={currentSearch} />
              </SmartLink>
            ))}
          </div>
        )}
      </div>
    </article>
  )
}
