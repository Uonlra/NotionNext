import LazyImage from '@/components/LazyImage'
import SmartLink from '@/components/SmartLink'
import { siteConfig } from '@/lib/config'
import { useGlobal } from '@/lib/global'
import CONFIG from '../config'
import { postHref } from './postLinks'
import styles from './Article.module.css'

export default function PostRecommend({ recommendPosts, siteInfo }) {
  const { locale } = useGlobal()
  if (
    !siteConfig('HEO_ARTICLE_RECOMMEND', true, CONFIG) ||
    !recommendPosts?.length
  )
    return null
  return (
    <section className='mt-8'>
      <h2 className='mb-4 text-lg font-bold'>{locale.COMMON.RELATE_POSTS}</h2>
      <div className={styles.related}>
        {recommendPosts.map(post => {
          const href = postHref(post, siteConfig('SUB_PATH', ''))
          if (!href) return null
          const cover = post.pageCoverThumbnail || siteInfo?.pageCover
          return (
            <SmartLink key={href} title={post.title} href={href}>
              {cover && <LazyImage src={cover} alt='' />}
              <span>{post.title}</span>
            </SmartLink>
          )
        })}
      </div>
    </section>
  )
}
