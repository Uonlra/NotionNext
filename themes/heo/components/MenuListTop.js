import { siteConfig } from '@/lib/config'
import { useGlobal } from '@/lib/global'
import CONFIG from '../config'
import { MenuItemDrop } from './MenuItemDrop'

export function useMenuLinks({ customNav, customMenu }) {
  const { locale } = useGlobal()
  if (siteConfig('CUSTOM_MENU') && customMenu?.length)
    return customMenu.filter(link => link?.show)

  const defaults = [
    ['INDEX', locale.NAV.INDEX, '/', 'fa-house'],
    ['CATEGORY', locale.COMMON.CATEGORY, '/category', 'fa-folder'],
    ['TAG', locale.COMMON.TAGS, '/tag', 'fa-tag'],
    ['ARCHIVE', locale.NAV.ARCHIVE, '/archive', 'fa-archive']
  ]
    .filter(([key]) => siteConfig('HEO_MENU_' + key, true, CONFIG))
    .map(([, name, href, icon]) => ({
      name,
      href,
      icon: 'fas ' + icon,
      show: true
    }))
  // Search already has a dedicated control in the header.
  return defaults.concat(
    (customNav || []).filter(
      link => link?.show && !defaults.some(item => item.href === link.href)
    )
  )
}

export const MenuListTop = props => {
  const { locale } = useGlobal()
  const links = useMenuLinks(props)
  if (!links.length) return null
  return (
    <nav aria-label={locale.NAV.NAVIGATOR} className='heo-menu'>
      {links.map(link => (
        <MenuItemDrop key={link.id || link.name} link={link} />
      ))}
    </nav>
  )
}
