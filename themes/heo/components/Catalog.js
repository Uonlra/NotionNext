import { useGlobal } from '@/lib/global'
import { useEffect, useRef, useState } from 'react'
import styles from './Sidebar.module.css'

export default function Catalog({ toc }) {
  const { locale } = useGlobal()
  const list = useRef(null)
  const [active, setActive] = useState(null)

  useEffect(() => {
    if (!toc?.length) return
    const container = list.current
    let headings
    let frame
    const update = () => {
      frame = null
      if (!container.clientHeight) return
      // Scope the list to this article. Announcements may contain their own headings.
      if (!headings?.length) {
        headings = document.querySelectorAll(
          '#article-wrapper #notion-article .notion-h[data-id]'
        )
      }
      let current = headings[0]
      for (const heading of headings) {
        if (heading.getBoundingClientRect().top > 105) break
        current = heading
      }
      setActive(current?.dataset.id)
    }
    const schedule = () => {
      if (frame == null) frame = requestAnimationFrame(update)
    }
    update()
    const observer =
      typeof ResizeObserver === 'function' ? new ResizeObserver(schedule) : null
    observer?.observe(container)
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    return () => {
      observer?.disconnect()
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      if (frame != null) cancelAnimationFrame(frame)
    }
  }, [toc])

  useEffect(() => {
    const container = list.current
    const selected = container?.querySelector('[aria-current]')
    if (!selected) return
    const top = selected.offsetTop
    const bottom = top + selected.offsetHeight
    if (
      top < container.scrollTop ||
      bottom > container.scrollTop + container.clientHeight
    ) {
      container.scrollTop = top - container.clientHeight / 3
    }
  }, [active])

  if (!toc?.length) return null
  const title = locale.COMMON.TABLE_OF_CONTENTS
  return (
    <nav aria-label={title} className={styles.catalog}>
      <h2>
        <i aria-hidden='true' className='fas fa-stream' /> {title}
      </h2>
      <div ref={list} className={styles.outline}>
        {toc.map(item => {
          const id = item.id.replace(/-/g, '')
          return (
            <a
              key={id}
              href={`#${id}`}
              style={{
                paddingInlineStart: `${0.8 + (item.indentLevel || 0)}rem`
              }}
              aria-current={active === id ? 'location' : undefined}
            >
              {item.text}
            </a>
          )
        })}
      </div>
    </nav>
  )
}
