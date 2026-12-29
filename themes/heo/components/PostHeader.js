import LazyImage from '@/components/LazyImage'
import NotionIcon from '@/components/NotionIcon'
import SmartLink from '@/components/SmartLink'
import WordCount from '@/components/WordCount'
import { siteConfig } from '@/lib/config'
import { formatDateFmt } from '@/lib/utils/formatDate'
import styles from './Article.module.css'

export default function PostHeader({ post, siteInfo, lock, locale }) {
  if (!post) return null
  const cover = post.pageCover || siteInfo?.pageCover
  const published = post.type !== 'Page' && post.publishDay
  const updated = post.lastEditedDay && post.lastEditedDay !== published
  const month =
    post.publishDate && Number.isFinite(new Date(post.publishDate).getTime())
      ? formatDateFmt(post.publishDate, 'yyyy-MM')
      : null

  return (
    <header id='post-bg' className={`heo-shell ${styles.header}`}>
      {cover && (
        <LazyImage
          key={cover}
          priority
          id='post-cover'
          className={styles.cover}
          src={cover}
          alt=''
        />
      )}
      <div id='post-info' className={styles.intro}>
        {(post.category || post.tagItems?.length > 0) && (
          <div className={styles.topics}>
            {post.category && (
              <SmartLink
                href={`/category/${encodeURIComponent(post.category)}`}
                className={styles.category}
              >
                {post.category}
              </SmartLink>
            )}
            {post.tagItems?.map(tag => (
              <SmartLink
                key={tag.name}
                href={`/tag/${encodeURIComponent(tag.name)}`}
              >
                <span aria-hidden='true'># </span>
                {tag.name}
              </SmartLink>
            ))}
          </div>
        )}
        <h1>
          {siteConfig('POST_TITLE_ICON') && <NotionIcon icon={post.pageIcon} />}
          {post.title}
        </h1>
        <div className={styles.metadata}>
          {published && (
            <SmartLink
              href={month ? '/archive#' + month : '/archive'}
              title={locale?.COMMON.POST_TIME}
            >
              <i aria-hidden='true' className='far fa-calendar' />
              <span className='sr-only'>{locale?.COMMON.POST_TIME}</span>
              {published}
            </SmartLink>
          )}
          {updated && (
            <span title={locale?.COMMON.LAST_EDITED_TIME}>
              <i aria-hidden='true' className='far fa-calendar-check' />
              <span className='sr-only'>{locale?.COMMON.LAST_EDITED_TIME}</span>
              {post.lastEditedDay}
            </span>
          )}
          {!lock && (
            <WordCount wordCount={post.wordCount} readTime={post.readTime} />
          )}
          {siteConfig('ANALYTICS_BUSUANZI_ENABLE') && (
            <span className='busuanzi_container_page_pv'>
              <i aria-hidden='true' className='far fa-eye' />
              <span className='busuanzi_value_page_pv' />
              <span className='sr-only'>{locale?.COMMON.VIEWS}</span>
            </span>
          )}
        </div>
      </div>
    </header>
  )
}
