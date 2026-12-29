import SmartLink from '@/components/SmartLink'
import { useGlobal } from '@/lib/global'
import { useRouter } from 'next/router'
import { useEffect, useRef } from 'react'
import styles from './Posts.module.css'

export default function CategoryBar({ categoryOptions, category }) {
  const { locale } = useGlobal()
  const router = useRouter()
  const current = category || router.query?.category
  const selected = useRef(null)
  useEffect(() => {
    const link = selected.current
    if (!link) return
    const bar = link.parentElement
    bar.scrollLeft = link.offsetLeft - (bar.clientWidth - link.offsetWidth) / 2
  }, [current])

  return (
    <nav
      id='category-bar'
      aria-label={locale.COMMON.CATEGORY}
      className={styles.nav}
    >
      <div id='category-bar-items' className={styles.categories}>
        <SmartLink
          href='/'
          aria-current={
            !current && !router.query?.tag && router.route !== '/archive'
              ? 'page'
              : undefined
          }
        >
          {locale.COMMON.LATEST_POSTS}
        </SmartLink>
        {categoryOptions?.map(({ name }) => (
          <span key={name} ref={current === name ? selected : null}>
            <SmartLink
              href={`/category/${encodeURIComponent(name)}`}
              aria-current={current === name ? 'page' : undefined}
            >
              {name}
            </SmartLink>
          </span>
        ))}
      </div>
      <SmartLink
        href='/category'
        title={locale.MENU.CATEGORY}
        aria-label={locale.MENU.CATEGORY}
        className={styles.all}
      >
        <i aria-hidden='true' className='fas fa-border-all' />
      </SmartLink>
    </nav>
  )
}
