import { useGlobal } from '@/lib/global'
import { useEffect, useRef, useState } from 'react'

/** One scroll listener drives the fixed header and the return-to-top button. */
export default function ReadingProgress({ showTop, onDirectionChange }) {
  const { locale } = useGlobal()
  const bar = useRef(null)
  const [percentage, setPercentage] = useState(0)

  useEffect(() => {
    const article = document.querySelector('#article-wrapper #notion-article')
    const indicator = bar.current
    let frame = null
    let previousY = 0
    let direction
    let progress

    function update() {
      frame = null
      const y = Math.max(0, window.scrollY)
      // A resize or an image load can change progress without changing direction.
      let nextDirection = direction
      if (y === 0) nextDirection = ''
      else if (y !== previousY) nextDirection = y > previousY ? 'down' : 'up'
      previousY = y
      if (nextDirection !== direction) {
        direction = nextDirection
        onDirectionChange(direction)
      }

      const end = article
        ? article.getBoundingClientRect().bottom + window.scrollY
        : document.documentElement.scrollHeight
      const distance = end - window.innerHeight
      const fraction = distance > 0 ? Math.min(1, y / distance) : Number(y > 0)
      indicator.style.transform = `scaleX(${fraction})`
      // Hiding the focused button partway through a smooth scroll can stop
      // Chromium before the first row is reached on long pages.
      const nextProgress = y === 0 ? 0 : Math.max(1, Math.floor(fraction * 100))
      if (showTop && progress !== nextProgress) {
        progress = nextProgress
        setPercentage(progress)
      }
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
  }, [showTop, onDirectionChange])

  return (
    <>
      <div ref={bar} className='heo-progress' aria-hidden='true' />
      {showTop && (
        <button
          type='button'
          hidden={!percentage}
          title={`${locale.POST.TOP} · ${percentage}%`}
          aria-label={locale.POST.TOP}
          className='heo-tool heo-back'
          onClick={() =>
            window.scrollTo({
              top: 0,
              behavior: window.matchMedia?.('(prefers-reduced-motion: reduce)')
                .matches
                ? 'auto'
                : 'smooth'
            })
          }
        >
          {percentage < 100 && (
            <span className='heo-percentage' aria-hidden='true'>
              {percentage}
            </span>
          )}
          <i aria-hidden='true' className='fas fa-arrow-up' />
        </button>
      )}
    </>
  )
}
