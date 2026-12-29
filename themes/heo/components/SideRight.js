import Live2D from '@/components/Live2D'
import { siteConfig } from '@/lib/config'
import { useGlobal } from '@/lib/global'
import dynamic from 'next/dynamic'
import CONFIG from '../config'
import { AnalyticsCard } from './AnalyticsCard'
import Catalog from './Catalog'
import { InfoCard } from './InfoCard'
import LatestPostsGroupMini from './LatestPostsGroupMini'
import TagGroups from './TagGroups'
import TouchMeCard from './TouchMeCard'
import styles from './Sidebar.module.css'

const FacebookPage = dynamic(() => import('@/components/FacebookPage'), {
  ssr: false
})

export default function SideRight(props) {
  const { post, lock, tagOptions, rightAreaSlot, latestPosts } = props
  const { locale } = useGlobal()
  const toc =
    !lock && post?.toc?.length > 0 && siteConfig('HEO_WIDGET_TOC', true, CONFIG)

  return (
    <aside id='sideRight' className={`hidden xl:block ${styles.sidebar}`}>
      {!toc && (
        <>
          <InfoCard {...props} notice={post ? null : props.notice} />
          <TouchMeCard />
          {latestPosts?.length > 0 &&
            siteConfig('HEO_WIDGET_LATEST_POSTS', true, CONFIG) && (
              <section className={styles.panel}>
                <LatestPostsGroupMini {...props} />
              </section>
            )}
          {tagOptions?.length > 0 && (
            <section className={styles.panel}>
              <h2>{locale.COMMON.TAGS}</h2>
              <TagGroups tags={tagOptions.slice(0, 60)} />
            </section>
          )}
          {siteConfig('HEO_WIDGET_ANALYTICS', false, CONFIG) && (
            <section className={styles.panel}>
              <AnalyticsCard {...props} />
            </section>
          )}
        </>
      )}
      {rightAreaSlot}
      {siteConfig('FACEBOOK_APP_ID') && siteConfig('FACEBOOK_PAGE') && (
        <FacebookPage />
      )}
      <Live2D />
      {toc && (
        <div className={`${styles.panel} ${styles.sticky}`}>
          <Catalog toc={post.toc} />
        </div>
      )}
    </aside>
  )
}
