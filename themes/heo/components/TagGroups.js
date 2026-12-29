import SmartLink from '@/components/SmartLink'
import { useRouter } from 'next/router'
import styles from './Sidebar.module.css'

export default function TagGroups({ tags, className }) {
  const { tag: currentTag } = useRouter().query
  if (!tags?.length) return null
  return (
    <div className={styles.tags}>
      {tags.map(tag => (
        <SmartLink
          key={tag.name}
          href={`/tag/${encodeURIComponent(tag.name)}`}
          aria-current={currentTag === tag.name ? 'page' : undefined}
          className={className}
        >
          #{tag.name}
          {tag.count > 0 && <sup>{tag.count}</sup>}
        </SmartLink>
      ))}
    </div>
  )
}
