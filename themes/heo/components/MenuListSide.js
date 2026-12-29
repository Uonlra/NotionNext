import { useGlobal } from '@/lib/global'
import { MenuItemCollapse } from './MenuItemCollapse'
import { useMenuLinks } from './MenuListTop'

export const MenuListSide = props => {
  const { locale } = useGlobal()
  const links = useMenuLinks(props)
  if (!links.length) return null
  return (
    <nav className='space-y-1' aria-label={locale.NAV.NAVIGATOR}>
      {links.map(link => (
        <MenuItemCollapse key={link.id || link.name} link={link} />
      ))}
    </nav>
  )
}
