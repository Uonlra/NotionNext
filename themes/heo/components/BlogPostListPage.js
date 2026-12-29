import { siteConfig } from '@/lib/config'
import { useGlobal } from '@/lib/global'
import { BlogPostGrid } from './BlogPostCard'
import BlogPostListEmpty from './BlogPostListEmpty'
import PaginationNumber from './PaginationNumber'

export default function BlogPostListPage({
  page = 1,
  posts = [],
  postCount,
  currentSearch,
  ...props
}) {
  const { NOTION_CONFIG } = useGlobal()
  const pageSize = Number(siteConfig('POSTS_PER_PAGE', 12, NOTION_CONFIG)) || 12
  const totalPage = Math.ceil((postCount ?? posts?.length) / pageSize)
  if (!posts?.length || page > totalPage)
    return <BlogPostListEmpty currentSearch={currentSearch} />

  return (
    <div id='container'>
      <BlogPostGrid currentSearch={currentSearch} posts={posts} {...props} />
      {totalPage > 1 && <PaginationNumber page={page} totalPage={totalPage} />}
    </div>
  )
}
