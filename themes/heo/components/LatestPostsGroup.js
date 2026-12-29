import { useGlobal } from '@/lib/global'
import { BlogPostGrid } from './BlogPostCard'

export default function LatestPostsGroup({ latestPosts, siteInfo }) {
  const { locale } = useGlobal()
  if (!latestPosts?.length) return null
  return (
    <section>
      <h2 className='text-xl font-semibold mb-4'>
        {locale.COMMON.LATEST_POSTS}
      </h2>
      <BlogPostGrid
        posts={latestPosts}
        showSummary={false}
        siteInfo={siteInfo}
      />
    </section>
  )
}
