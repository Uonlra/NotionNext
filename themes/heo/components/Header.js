import { siteConfig } from '@/lib/config'
import { useGlobal } from '@/lib/global'
import { useRef } from 'react'
import CONFIG from '../config'
import DarkModeButton from './DarkModeButton'
import FloatTocButton from './FloatTocButton'
import Logo from './Logo'
import { MenuListTop } from './MenuListTop'
import RandomPostButton from './RandomPostButton'
import ReadingProgress from './ReadingProgress'
import SearchButton from './SearchButton'
import SlideOver from './SlideOver'

export default function Header(props) {
  const { locale, fullWidth } = useGlobal()
  const slideOverRef = useRef(null)

  return (
    <header id='nav' className='heo-header'>
      <div className='heo-shell heo-nav'>
        <Logo {...props} />
        <div className='hidden lg:block min-w-0'>
          <MenuListTop {...props} />
        </div>
        <div className='heo-tools'>
          <ReadingProgress
            key={props.post?.id + '-' + !!props.lock}
            showTop={siteConfig('HEO_WIDGET_TO_TOP', true, CONFIG)}
          />
          {siteConfig('HEO_WIDGET_TOC', true, CONFIG) && (
            <FloatTocButton
              post={props.post}
              lock={props.lock}
              fullWidth={fullWidth}
            />
          )}
          <div className='hidden md:flex'>
            <RandomPostButton {...props} />
          </div>
          {siteConfig('HEO_MENU_SEARCH', true, CONFIG) && (
            <SearchButton {...props} />
          )}
          {siteConfig('HEO_WIDGET_DARK_MODE', true, CONFIG) &&
            !siteConfig('THEME_SWITCH') && <DarkModeButton />}
          <button
            type='button'
            aria-label={locale.NAV.NAVIGATOR}
            aria-haspopup='dialog'
            className='heo-tool heo-menu-toggle'
            onClick={() => slideOverRef.current?.toggleSlideOvers()}
          >
            <i className='fas fa-bars' aria-hidden='true' />
          </button>
        </div>
        <SlideOver cRef={slideOverRef} {...props} />
      </div>
    </header>
  )
}
