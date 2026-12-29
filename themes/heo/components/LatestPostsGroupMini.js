import LazyImage from '@/components/LazyImage'
import SmartLink from '@/components/SmartLink'
import { siteConfig } from '@/lib/config'
import { useGlobal } from '@/lib/global'
import { postHref } from './postLinks'
import styles from './Sidebar.module.css'

export default function LatestPostsGroupMini({ latestPosts, siteInfo, post }) {
  const { locale } = useGlobal()
  const subPath = siteConfig('SUB_PATH', '')
  return (
    <>
      <h2>{locale.COMMON.LATEST_POSTS}</h2>
      <ul className={styles.latest}>
        {latestPosts.map(item => {
          const href = postHref(item, subPath)
          if (!href) return null
          const image = item.pageCoverThumbnail || siteInfo?.pageCover
          return (
            <li key={href}>
              <SmartLink
                href={href}
                aria-current={item.id === post?.id ? 'page' : undefined}
              >
                {image && (
                  <LazyImage
                    src={image}
                    alt=''
                    width={60}
                    height={50}
                    className='shrink-0 object-cover rounded-lg'
                  />
                )}
                <div>
                  <span className='line-clamp-2'>{item.title}</span>
                  <time>{item.publishDay || item.lastEditedDay}</time>
                </div>
              </SmartLink>
            </li>
          )
        })}
      </ul>
    </>
  )
}
