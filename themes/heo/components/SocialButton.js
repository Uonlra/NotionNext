import { siteConfig } from '@/lib/config'
import { useGlobal } from '@/lib/global'
import { resolveContactEmail } from '@/lib/plugins/mailEncrypt'

const contacts = [
  ['GITHUB', 'GitHub', 'github'],
  ['ORCID', 'ORCID', 'orcid'],
  ['CSDN', 'CSDN', 'csdn'],
  ['JUEJIN', '稀土掘金', 'juejin'],
  ['TWITTER', 'X / Twitter', 'twitter'],
  ['TELEGRAM', 'Telegram', 'telegram'],
  ['LINKEDIN', 'LinkedIn', 'linkedin'],
  ['WEIBO', '微博', 'weibo'],
  ['INSTAGRAM', 'Instagram', 'instagram'],
  ['BILIBILI', '哔哩哔哩', 'bilibili'],
  ['YOUTUBE', 'YouTube', 'youtube']
]

export default function SocialButton() {
  const { locale } = useGlobal()
  const email = siteConfig('CONTACT_EMAIL')
  const subPath = siteConfig('SUB_PATH', '').replace(/\/$/, '')
  const links = contacts
    .map(([key, label, icon]) => ({
      label,
      icon: 'fab fa-' + icon,
      url: siteConfig('CONTACT_' + key)
    }))
    .filter(link => link.url)
  if (siteConfig('ENABLE_RSS')) {
    links.push({
      label: locale.NAV.RSS,
      icon: 'fas fa-rss',
      url: subPath + '/rss/feed.xml'
    })
  }
  if (!links.length && !email) return null

  return (
    <div className='heo-shell flex flex-wrap justify-center gap-2 text-xl pt-5 pb-4'>
      {links.map(({ label, icon, url }) => (
        <a
          key={label}
          href={url}
          aria-label={label}
          title={label}
          className='heo-tool'
          target='_blank'
          rel='noopener noreferrer'
        >
          <i className={icon} aria-hidden='true' />
        </a>
      ))}
      {email && (
        <button
          type='button'
          aria-label={locale.NAV.MAIL}
          title={locale.NAV.MAIL}
          className='heo-tool'
          onClick={() => {
            window.location.href = 'mailto:' + resolveContactEmail(email)
          }}
        >
          <i className='fas fa-envelope' aria-hidden='true' />
        </button>
      )}
    </div>
  )
}
