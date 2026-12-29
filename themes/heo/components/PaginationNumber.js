import SmartLink from '@/components/SmartLink'
import { useGlobal } from '@/lib/global'
import { useRouter } from 'next/router'
import styles from './Posts.module.css'

export default function PaginationNumber({ page, totalPage }) {
  const router = useRouter()
  const { locale } = useGlobal()
  const current = Number(page) || 1
  const prefix = router.asPath
    .split(/[?#]/)[0]
    .replace(/\/$/, '')
    .replace(/\/page\/\d+(?:\.html)?$/, '')
  const href = number =>
    number === 1 ? prefix || '/' : `${prefix}/page/${number}`
  const first = Math.max(1, Math.min(current - 2, totalPage - 4))
  const numbers = Array.from(
    { length: Math.min(totalPage, 5) },
    (_, i) => first + i
  )

  return (
    <nav className={styles.pagination} aria-label='分页'>
      {current > 1 && (
        <SmartLink
          href={href(current - 1)}
          rel='prev'
          aria-label={locale.PAGINATION.PREV}
        >
          <i className='fas fa-angle-left' aria-hidden='true' />
        </SmartLink>
      )}
      {numbers.map(number => (
        <SmartLink
          key={number}
          href={href(number)}
          aria-current={number === current ? 'page' : undefined}
        >
          {number}
        </SmartLink>
      ))}
      {current < totalPage && (
        <SmartLink
          href={href(current + 1)}
          rel='next'
          aria-label={locale.PAGINATION.NEXT}
        >
          <i className='fas fa-angle-right' aria-hidden='true' />
        </SmartLink>
      )}
      {totalPage > 5 && (
        <form
          onSubmit={event => {
            event.preventDefault()
            const number = Number(event.currentTarget.elements.page.value)
            if (Number.isInteger(number) && number >= 1 && number <= totalPage)
              router.push(href(number))
          }}
        >
          <input
            aria-label='跳转到第几页'
            type='number'
            name='page'
            inputMode='numeric'
            min='1'
            max={totalPage}
            required
          />
          <span> / {totalPage}</span>
          <button type='submit' aria-label='跳转'>
            <i className='fas fa-arrow-right' aria-hidden='true' />
          </button>
        </form>
      )}
    </nav>
  )
}
