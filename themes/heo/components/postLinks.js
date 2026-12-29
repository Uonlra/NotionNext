// NotionNext has already resolved custom paths and prefixes in href.
export function postHref(post, subPath = '') {
  if (post?.href && post.href !== '#') return post.href
  if (!post?.slug) return null
  return `${subPath.replace(/\/+$/, '')}/${post.slug.replace(/^\/+/, '')}`
}

export function getFeaturedPosts(
  { allNavPages, latestPosts, posts },
  tag,
  sortByUpdate
) {
  const published = allNavPages?.length ? allNavPages : posts || []
  const latest = latestPosts?.length ? latestPosts : published
  const tagged = tag
    ? published.filter(post => post?.tags?.includes(tag) && postHref(post))
    : []
  const selected = tagged.length
    ? tagged
    : latest.filter(post => postHref(post))

  // Never change the list shared by search, archives and adjacent links.
  if (sortByUpdate) {
    selected.sort(
      (a, b) =>
        (new Date(b.lastEditedDate).getTime() || 0) -
        (new Date(a.lastEditedDate).getTime() || 0)
    )
  }
  return selected.slice(0, 6)
}
