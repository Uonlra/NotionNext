import { siteConfig } from '@/lib/config'
import { useGlobal } from '@/lib/global'
import { getListByPage } from '@/lib/utils'
import { useEffect, useRef, useState } from 'react'
import { BlogPostGrid } from './BlogPostCard'
import BlogPostListEmpty from './BlogPostListEmpty'

export default function BlogPostListScroll({
  posts = [],
  currentSearch,
  ...props
}) {
  const { locale, NOTION_CONFIG } = useGlobal()
  const [page, setPage] = useState(1)
  const more = useRef(null)
  const pageSize = Number(siteConfig('POSTS_PER_PAGE', 12, NOTION_CONFIG)) || 12
  const visible = getListByPage(posts || [], page, pageSize)
  const hasMore = visible.length < (posts?.length || 0)

  useEffect(() => {
    if (
      !hasMore ||
      !more.current ||
      typeof IntersectionObserver === 'undefined'
    )
      return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          observer.disconnect()
          setPage(page + 1)
        }
      },
      { rootMargin: '0px 0px 240px' }
    )
    observer.observe(more.current)
    return () => observer.disconnect()
  }, [hasMore, page])

  if (!visible.length)
    return <BlogPostListEmpty currentSearch={currentSearch} />
  return (
    <div id='container'>
      <BlogPostGrid currentSearch={currentSearch} posts={visible} {...props} />
      <div className='mt-6 text-center text-sm text-[var(--heo-muted)]'>
        {hasMore ? (
          <button
            ref={more}
            type='button'
            onClick={() => setPage(page + 1)}
            className='px-6 py-3 rounded-xl bg-[var(--heo-surface)]'
          >
            {locale.COMMON.MORE}
          </button>
        ) : (
          locale.COMMON.NO_MORE
        )}
      </div>
    </div>
  )
}
