import { useGlobal } from '@/lib/global'
import { useEffect, useRef } from 'react'

/** Keep the indicator out of layout and avoid rendering React on every scroll. */
export default function ReadingProgress({ showTop }) {
  const { locale } = useGlobal()
  const bar = useRef(null)
  const back = useRef(null)
  useEffect(() => {
    const article = document.querySelector('#article-wrapper #notion-article')
    const indicator = bar.current
    let frame = null
    function update() {
      frame = null
      const end = article
        ? article.getBoundingClientRect().bottom + window.scrollY
        : document.documentElement.scrollHeight
      const distance = end - window.innerHeight
      const fraction =
        distance > 0 ? Math.min(1, Math.max(0, window.scrollY / distance)) : 0
      if (back.current)
        back.current.hidden = window.scrollY < window.innerHeight / 2
      indicator.style.transform = `scaleX(${fraction})`
    }
    function schedule() {
      if (frame === null) frame = requestAnimationFrame(update)
    }
    update()
    const resize =
      typeof ResizeObserver === 'function' ? new ResizeObserver(schedule) : null
    resize?.observe(article || document.body)
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    return () => {
      resize?.disconnect()
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      if (frame !== null) cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <>
      <div ref={bar} className='heo-progress' aria-hidden='true' />
      {showTop && (
        <button
          type='button'
          hidden
          ref={back}
          aria-label={locale.POST.TOP}
          className='heo-tool heo-back'
          onClick={() =>
            window.scrollTo({
              top: 0,
              behavior: window.matchMedia('(prefers-reduced-motion: reduce)')
                .matches
                ? 'auto'
                : 'smooth'
            })
          }
        >
          <i aria-hidden='true' className='fas fa-arrow-up' />
        </button>
      )}
    </>
  )
}
