import { siteConfig } from '@/lib/config'
import { useGlobal } from '@/lib/global'
import { useEffect, useRef, useState } from 'react'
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
  const headerRef = useRef(null)
  const [direction, setDirection] = useState('')
  const author = siteConfig('AUTHOR') || siteConfig('TITLE')
  const bio = siteConfig('BIO')
  const signature = [author, bio].filter(Boolean).join(' | ')

  // Reserve the full nav height, including any wrapped custom menu rows.
  useEffect(() => {
    const header = headerRef.current
    const slot = header.parentElement
    const measure = () => {
      slot.style.setProperty('--heo-nav-height', header.offsetHeight + 'px')
    }
    measure()
    if (typeof ResizeObserver === 'undefined') {
      window.addEventListener('resize', measure)
      return () => window.removeEventListener('resize', measure)
    }
    const observer = new ResizeObserver(measure)
    observer.observe(header)
    return () => observer.disconnect()
  }, [])

  return (
    <div className='heo-header-slot'>
      <header
        id='nav'
        ref={headerRef}
        data-scroll={direction || undefined}
        className='heo-header'
      >
        <div className='heo-shell heo-nav'>
          <Logo {...props} />
          <div
            id='nav-bar-swipe'
            data-signature={signature ? 'true' : undefined}
            className='hidden lg:block relative min-w-0 flex-1'
          >
            <MenuListTop {...props} />
            {signature && (
              <span className='heo-signature truncate' title={signature}>
                {signature}
              </span>
            )}
          </div>
          <div className='heo-tools'>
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
            <ReadingProgress
              key={props.post?.id + '-' + !!props.lock}
              showTop={siteConfig('HEO_WIDGET_TO_TOP', true, CONFIG)}
              onDirectionChange={setDirection}
            />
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
    </div>
  )
}
