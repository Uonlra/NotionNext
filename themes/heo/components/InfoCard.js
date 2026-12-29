import LazyImage from '@/components/LazyImage'
import { siteConfig } from '@/lib/config'
import SmartLink from '@/components/SmartLink'
import { useGlobal } from '@/lib/global'
import { useState } from 'react'
import CONFIG from '../config'
import Announcement from './Announcement'
import styles from './Sidebar.module.css'

export function normalizeInfoCardGreetings(value) {
  if (Array.isArray(value)) {
    return value.map(item => String(item).trim()).filter(Boolean)
  }

  if (typeof value !== 'string') {
    return []
  }

  const trimmed = value.trim()
  if (!trimmed) {
    return []
  }

  if (trimmed.startsWith('[') && trimmed.endsWith(']')) {
    try {
      const parsed = JSON.parse(trimmed.replace(/'/g, '"'))
      return normalizeInfoCardGreetings(parsed)
    } catch {
      return trimmed
        .slice(1, -1)
        .split(',')
        .map(item => item.trim().replace(/^['"]|['"]$/g, ''))
        .filter(Boolean)
    }
  }

  return [trimmed]
}

export function shouldUseInfoCardBlurAvatar(isSlugPage, avatarBlurEnabled) {
  return Boolean(isSlugPage && avatarBlurEnabled)
}

export function InfoCard({ siteInfo, notice, post }) {
  const { locale } = useGlobal()
  const config = name => siteConfig('HEO_INFO_CARD_' + name, null, CONFIG)
  const blur = shouldUseInfoCardBlurAvatar(post, config('AVATAR_BLUR'))
  const links = [
    [config('URL1'), config('ICON1'), locale.NAV.ABOUT],
    [config('URL2'), config('ICON2'), 'GitHub'],
    [siteConfig('CONTACT_ORCID'), config('ICON_ORCID'), 'ORCID'],
    [siteConfig('CONTACT_CSDN'), config('ICON_CSDN'), 'CSDN'],
    [siteConfig('CONTACT_JUEJIN'), config('ICON_JUEJIN'), '稀土掘金']
  ]
  const moreUrl = config('URL3')
  const moreLabel = config('TEXT3') || locale.COMMON.MORE
  return (
    <section className={styles.profile}>
      <div className={styles.author}>
        {siteInfo?.icon && (
          <LazyImage
            src={siteInfo.icon}
            alt=''
            width={56}
            height={56}
            className={blur ? styles.decorative : styles.avatar}
          />
        )}
        <div>
          <GreetingsWords />
          <h2>{siteConfig('AUTHOR')}</h2>
        </div>
      </div>
      {notice?.blockMap ? (
        <Announcement post={notice} />
      ) : (
        siteInfo?.description && <p>{siteInfo.description}</p>
      )}
      <div className={styles.contacts}>
        {links
          .filter(([href]) => href)
          .map(([href, icon, label]) => (
            <SmartLink key={label} href={href} title={label} aria-label={label}>
              <i className={icon} aria-hidden='true' />
            </SmartLink>
          ))}
        {moreUrl && (
          <SmartLink href={moreUrl} className={styles.more}>
            {moreLabel} <i className='fas fa-arrow-right' aria-hidden='true' />
          </SmartLink>
        )}
      </div>
    </section>
  )
}

function GreetingsWords() {
  const greetings = normalizeInfoCardGreetings(
    siteConfig('HEO_INFOCARD_GREETINGS', null, CONFIG)
  )
  const [index, setIndex] = useState(0)
  if (greetings.length < 2) return greetings[0] || null
  return (
    <button
      type='button'
      title='切换问候语'
      onClick={() => setIndex((index + 1) % greetings.length)}
    >
      {greetings[index % greetings.length]}
      <i aria-hidden='true' className='fas fa-sync-alt' />
    </button>
  )
}
