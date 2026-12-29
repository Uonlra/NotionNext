import { useCallback, useEffect, useRef, useState } from 'react'
import Catalog from './Catalog'

/** 移动端悬浮目录按钮 */
export default function FloatTocButton({ post, lock, fullWidth }) {
  const [tocVisible, changeTocVisible] = useState(false)
  const buttonRef = useRef(null)
  const hasToc = Boolean(post && !lock && post.toc?.length)
  const closeToc = useCallback(() => {
    changeTocVisible(false)
    buttonRef.current?.focus({ preventScroll: true })
  }, [])

  useEffect(() => {
    changeTocVisible(false)
  }, [post?.id, hasToc])

  useEffect(() => {
    if (!tocVisible) return
    const onKeyDown = event => {
      if (event.key === 'Escape') {
        event.preventDefault()
        closeToc()
      }
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [tocVisible, closeToc])

  if (!hasToc) return null

  return (
    <div className={`z-40 ${fullWidth ? '' : 'xl:hidden'} `}>
      <button
        ref={buttonRef}
        type='button'
        id='toc-button'
        aria-label='文章目录'
        aria-expanded={tocVisible}
        aria-controls='heo-floating-toc'
        onClick={() => (tocVisible ? closeToc() : changeTocVisible(true))}
        className='heo-tool relative z-40'
      >
        <i aria-hidden='true' className='fa-list-ol cursor-pointer fas' />
      </button>

      {/* 仅在打开时挂载目录，避免在桌面重复监听滚动。 */}
      <div
        id='heo-floating-toc'
        aria-hidden={!tocVisible}
        inert={tocVisible ? undefined : ''}
        style={{
          visibility: tocVisible ? 'visible' : 'hidden',
          transitionDelay: tocVisible ? '0s, 0s, 0s' : '0s, 0s, 200ms'
        }}
        className={`${tocVisible ? 'shadow-card translate-x-0 opacity-100' : '-translate-y-2 opacity-0 pointer-events-none'} z-40 w-[min(20rem,calc(100vw-2rem))] transition-[opacity,transform,visibility] duration-200 motion-reduce:transition-none fixed right-4 top-[4.75rem] rounded-xl border border-[var(--heo-line)] bg-[var(--heo-surface)] shadow-xl`}
        onClick={event => {
          if (event.target.closest('a')) closeToc()
        }}
      >
        {tocVisible && <Catalog toc={post.toc} />}
      </div>

      {tocVisible && (
        <div
          id='right-drawer-background'
          aria-hidden='true'
          className='fixed inset-0 z-30 bg-slate-950/20'
          onClick={closeToc}
        />
      )}
    </div>
  )
}
