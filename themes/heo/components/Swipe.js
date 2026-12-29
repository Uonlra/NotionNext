import { ArrowRightCircle } from '@/components/HeroIcons'
import { useEffect, useId, useRef, useState } from 'react'

/** 通知切换时暂停交互中的计时器，避免焦点移到不可见内容。 */
export function Swipe({ items, interval = 3000, paused = false }) {
  const [step, setStep] = useState(0)
  const [expandedNotice, setExpandedNotice] = useState(null)
  const dialogRef = useRef(null)
  const dialogTitleId = useId()
  const [focused, setFocused] = useState(false)
  const [hovered, setHovered] = useState(false)
  const currentIndex = step % items.length
  const previousIndex = (currentIndex + items.length - 1) % items.length

  useEffect(() => {
    if (items.length < 2 || expandedNotice || paused || hovered || focused)
      return
    const timer = setInterval(() => setStep(prev => prev + 1), interval)
    return () => clearInterval(timer)
  }, [items.length, interval, expandedNotice, paused, hovered, focused])

  return (
    <div
      className='flex flex-1 items-center h-full min-w-0'
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setFocused(true)}
      onBlur={event => {
        if (!event.currentTarget.contains(event.relatedTarget))
          setFocused(false)
      }}
    >
      <div className='heo-notice-window'>
        {items.map((item, index) => {
          const active = index === currentIndex
          const url = typeof item.url === 'string' ? item.url.trim() : ''
          const href = /^[^@\s/:]+@[^@\s/:]+$/.test(url) ? 'mailto:' + url : url
          const isLink = /^(?:https?:\/\/|mailto:|tel:|\/|#|\.\.?\/)/i.test(
            href
          )
          // Animate only the outgoing and incoming rows, never the initial paint.
          const moving = step > 0 && items.length > 1
          const animation = active
            ? moving
              ? 'heo-notice-enter'
              : ''
            : moving && index === previousIndex
              ? 'heo-notice-leave'
              : 'invisible'
          const className = 'heo-notice-item ' + animation
          const title = (
            <span
              className='block w-full truncate text-center'
              title={item.title}
            >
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
      </div>
      {items.length > 1 ? (
        <button
          type='button'
          className='heo-notice-next'
          aria-label='下一条通知'
          title='下一条通知'
          onClick={() => setStep(prev => prev + 1)}
        >
          <ArrowRightCircle className='w-5 h-5' />
        </button>
      ) : (
        <span className='heo-notice-next' aria-hidden='true'>
          <ArrowRightCircle className='w-5 h-5' />
        </span>
      )}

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
