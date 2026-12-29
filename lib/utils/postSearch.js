// Notion can return a single category or a multi-select array.
export function searchTerm(value) {
  const first = Array.isArray(value) ? value[0] : value
  return typeof first === 'string' ? first.trim() : ''
}

export function matchesPost(post, keyword) {
  if (!keyword) return false
  const term = keyword.toLowerCase()
  return [post.title, post.summary, post.tags, post.category]
    .flat()
    .some(
      field => typeof field === 'string' && field.toLowerCase().includes(term)
    )
}
