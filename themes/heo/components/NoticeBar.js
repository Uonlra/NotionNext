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

  const toggleLabel = paused ? '继续轮播通知' : '暂停轮播通知'
  return (
    <div
      role='region'
      aria-label={locale.COMMON.NOW}
      className='heo-shell heo-notice'
    >
      {notices.length > 1 ? (
        <button
          type='button'
          onClick={() => setPaused(value => !value)}
          aria-label={toggleLabel}
          title={toggleLabel}
          className='heo-notice-label'
        >
          {locale.COMMON.NOW}
          <i
            className={paused ? 'fas fa-play' : 'fas fa-pause'}
            aria-hidden='true'
          />
        </button>
      ) : (
        <span className='heo-notice-label'>{locale.COMMON.NOW}</span>
      )}
      <Swipe items={notices} interval={interval} paused={paused} />
    </div>
  )
}
