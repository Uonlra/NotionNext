import { useEffect, useState } from 'react'
import { siteConfig } from '@/lib/config'
import { useGlobal } from '@/lib/global'
import CONFIG from '../config'
import Swipe from './Swipe'

/**
 * 通知横幅
 */
export function NoticeBar() {
  const [paused, setPaused] = useState(false)
  useEffect(() => {
    const preference = window.matchMedia?.('(prefers-reduced-motion: reduce)')
    if (!preference) return
    const update = () => setPaused(preference.matches)
    update()
    preference.addEventListener?.('change', update)
    return () => preference.removeEventListener?.('change', update)
  }, [])
  let notices = siteConfig('HEO_NOTICE_BAR', null, CONFIG)
  const noticeInterval = siteConfig('HEO_NOTICE_BAR_INTERVAL', 3000, CONFIG)
  const configuredInterval =
    typeof noticeInterval === 'number' || typeof noticeInterval === 'string'
      ? Number(noticeInterval)
      : NaN
  const interval =
    Number.isFinite(configuredInterval) &&
    configuredInterval > 0 &&
    configuredInterval <= 2147483647
      ? configuredInterval
      : 3000
  const { locale } = useGlobal()
  if (typeof notices === 'string') {
    try {
      notices = JSON.parse(notices)
    } catch {
      return null
    }
  }
  if (!Array.isArray(notices)) return null
  notices = notices.filter(
    item => typeof item?.title === 'string' && item.title.trim()
  )
  if (!notices.length) return null

  return (
    <div className='heo-shell'>
      <div className='flex items-center min-w-0 gap-2 px-2 -mt-1 mb-3 text-sm text-[var(--heo-muted)]'>
        <span className='font-medium shrink-0 text-[var(--heo-ink-accent)]'>
          <i className='fas fa-bullhorn mr-2' aria-hidden='true' />
          {locale.COMMON.NOW}
        </span>
        <div className='min-w-0 flex-1 h-9'>
          <Swipe items={notices} interval={interval} paused={paused} />
        </div>
        {notices.length > 1 && (
          <button
            type='button'
            onClick={() => setPaused(value => !value)}
            aria-label={paused ? '继续轮播通知' : '暂停轮播通知'}
            className='shrink-0 h-9 w-9 rounded-full hover:bg-[var(--heo-subtle)]'
          >
            <i
              className={paused ? 'fas fa-play' : 'fas fa-pause'}
              aria-hidden='true'
            />
          </button>
        )}
      </div>
    </div>
  )
}
