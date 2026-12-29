import LazyImage from '@/components/LazyImage'
import SmartLink from '@/components/SmartLink'
import { siteConfig } from '@/lib/config'
import CONFIG from '../config'
import { postHref } from './postLinks'
import styles from './Posts.module.css'

export default function BlogPostArchive({ posts, archiveTitle, siteInfo }) {
  if (!posts?.length) return null
  const covers = siteConfig('HEO_POST_LIST_COVER', true, CONFIG)
  const fallback =
    siteConfig('HEO_POST_LIST_COVER_DEFAULT', true, CONFIG) &&
    siteInfo?.pageCover
  const preview = siteConfig('HEO_POST_LIST_PREVIEW', false, CONFIG)
  const subPath = siteConfig('SUB_PATH', '')
  return (
    <section className={styles.archive}>
      <h2 id={archiveTitle}>
        {archiveTitle}
        <span>{posts.length}</span>
      </h2>
      <ul>
        {posts.map(post => {
          const href = postHref(post, subPath)
          if (!href) return null
          const cover =
            covers &&
            !(preview && post.blockMap) &&
            (post.pageCoverThumbnail || fallback)
          return (
            <li key={href}>
              <SmartLink href={href} className={styles.row}>
                {cover && (
                  <LazyImage src={cover} alt='' width={92} height={64} />
                )}
                <div>
                  <time>{post.publishDay || post.lastEditedDay}</time>
                  <h3>{post.title}</h3>
                </div>
              </SmartLink>
              {post.category && (
                <SmartLink
                  className={styles.topic}
                  href={`/category/${encodeURIComponent(post.category)}`}
                >
                  {post.category}
                </SmartLink>
              )}
            </li>
          )
        })}
      </ul>
    </section>
  )
}
