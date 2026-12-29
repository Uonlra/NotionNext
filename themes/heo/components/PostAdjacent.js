import SmartLink from '@/components/SmartLink'
import { siteConfig } from '@/lib/config'
import { useGlobal } from '@/lib/global'
import CONFIG from '../config'
import { postHref } from './postLinks'
import styles from './Article.module.css'

export default function PostAdjacent({ post, prev, next }) {
  const { locale } = useGlobal()
  if (!siteConfig('HEO_ARTICLE_ADJACENT', null, CONFIG)) return null

  const subPath = siteConfig('SUB_PATH', '')
  const current = postHref(post, subPath)
  const previousUrl = postHref(prev, subPath)
  const nextUrl = postHref(next, subPath)
  const hasPrev = previousUrl && previousUrl !== current
  const hasNext = nextUrl && nextUrl !== current && nextUrl !== previousUrl
  if (!hasPrev && !hasNext) return null

  return (
    <nav id='article-end' className={styles.adjacent}>
      {hasPrev && (
        <SmartLink href={previousUrl} rel='prev'>
          <span>
            <i className='fas fa-arrow-left' aria-hidden='true' />{' '}
            {locale.COMMON.PREV_POST}
          </span>
          {prev.title}
        </SmartLink>
      )}
      {hasNext && (
        <SmartLink href={nextUrl} rel='next' className={styles.next}>
          <span>
            {locale.COMMON.NEXT_POST}{' '}
            <i className='fas fa-arrow-right' aria-hidden='true' />
          </span>
          {next.title}
        </SmartLink>
      )}
    </nav>
  )
}
