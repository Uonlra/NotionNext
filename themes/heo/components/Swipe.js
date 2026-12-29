import { useEffect, useId, useRef, useState } from 'react'

/** 通知切换时暂停交互中的计时器，避免焦点移到不可见内容。 */
export function Swipe({ items, interval = 3000, paused = false }) {
  const [activeIndex, setActiveIndex] = useState(0)
  const [expandedNotice, setExpandedNotice] = useState(null)
  const dialogRef = useRef(null)
  const dialogTitleId = useId()
  const [focused, setFocused] = useState(false)
  const [hovered, setHovered] = useState(false)
  const currentIndex = activeIndex % items.length

  useEffect(() => {
    if (items.length < 2 || expandedNotice || paused || hovered || focused)
      return
    const timer = setInterval(() => {
      // 函数式 setState，避免把 activeIndex 放进依赖数组导致每秒重建 interval
      setActiveIndex(prev => (prev + 1) % items.length)
    }, interval)
    return () => clearInterval(timer)
  }, [items.length, interval, expandedNotice, paused, hovered, focused])

  return (
    <div
      className='h-full relative w-full overflow-hidden'
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
    >
      {items.map((item, index) => {
        const active = index === currentIndex
        const url = typeof item.url === 'string' ? item.url.trim() : ''
        const href = /^[^@\s/:]+@[^@\s/:]+$/.test(url) ? 'mailto:' + url : url
        const isLink = /^(?:https?:\/\/|mailto:|tel:|\/|#|\.\.?\/)/i.test(href)
        const className = `absolute inset-0 w-full h-full flex justify-center items-center transition-opacity duration-300 ${
          active ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`
        const title = (
          <span className='block w-full min-w-0 truncate text-center '>
            {item.title}
          </span>
        )

        return isLink ? (
          <a
            key={index}
            href={href}
            target={/^https?:/i.test(href) ? '_blank' : undefined}
            rel='noopener noreferrer'
            tabIndex={active ? 0 : -1}
            aria-hidden={!active}
            className={className}
          >
            {title}
          </a>
        ) : (
          <button
            key={index}
            type='button'
            tabIndex={active ? 0 : -1}
            aria-hidden={!active}
            aria-haspopup='dialog'
            className={className}
            onClick={() => {
              setExpandedNotice(item)
              dialogRef.current?.showModal()
            }}
          >
            {title}
          </button>
        )
      })}

      <dialog
        ref={dialogRef}
        aria-labelledby={dialogTitleId}
        onClose={() => setExpandedNotice(null)}
        className='w-[calc(100%-2rem)] max-w-lg max-h-[80vh] overflow-y-auto rounded-xl p-5 bg-[var(--heo-color-card)] dark:bg-[var(--heo-color-card-dark)] text-[var(--heo-color-text)] dark:text-white backdrop:bg-black/50 cursor-auto'
      >
        <form method='dialog' className='flex justify-end'>
          <button
            type='submit'
            aria-label='Close notification'
            className='w-10 h-10 text-2xl'
          >
            ×
          </button>
        </form>
        <p id={dialogTitleId} className='whitespace-pre-wrap break-words'>
          {expandedNotice?.title}
        </p>
      </dialog>
    </div>
  )
}

export default Swipe
