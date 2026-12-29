import { useGlobal } from '@/lib/global'
import { useRouter } from 'next/router'
import { useEffect, useRef, useState } from 'react'
import styles from './Posts.module.css'

export default function SearchInput({ currentSearch, staticSearch }) {
  const { locale } = useGlobal()
  const router = useRouter()
  const input = useRef(null)
  const composing = useRef(false)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (!currentSearch) input.current?.focus({ preventScroll: true })
  }, [currentSearch])

  const submit = async event => {
    event.preventDefault()
    const keyword = input.current.value.trim()
    if (composing.current || loading) return
    if (!keyword) {
      input.current.focus()
      if (currentSearch) await router.push('/search')
      return
    }
    setLoading(true)
    try {
      // Dot segments are normalised by browsers and cannot be dynamic route segments.
      if (staticSearch || keyword === '.' || keyword === '..') {
        await router.push({ pathname: '/search', query: { s: keyword } })
      } else {
        await router.push('/search/' + encodeURIComponent(keyword))
      }
    } finally {
      setLoading(false)
    }
  }

  return (
    <form
      role='search'
      method='get'
      action='/search'
      onSubmit={event => {
        void submit(event)
      }}
      className={styles.search}
    >
      <input
        type='search'
        name='s'
        ref={input}
        key={currentSearch}
        defaultValue={currentSearch}
        aria-label={locale.SEARCH.ARTICLES}
        placeholder={locale.SEARCH.ARTICLES}
        onCompositionStart={() => {
          composing.current = true
        }}
        onCompositionEnd={() => {
          composing.current = false
        }}
      />
      <button type='submit' disabled={loading}>
        <i
          aria-hidden='true'
          className={loading ? 'fas fa-spinner animate-spin' : 'fas fa-search'}
        />
        {locale.NAV.SEARCH}
      </button>
    </form>
  )
}
