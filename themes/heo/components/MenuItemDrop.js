import SmartLink from '@/components/SmartLink'
import { useRouter } from 'next/router'
import { useId, useRef, useState } from 'react'

export function MenuItemDrop({ link }) {
  const { asPath } = useRouter()
  const [open, setOpen] = useState(false)
  const [hovered, setHovered] = useState(false)
  const expanded = hovered || open
  const trigger = useRef(null)
  const id = useId()
  if (!link?.show) return null
  const label = (
    <>
      {link.icon && <i className={link.icon} aria-hidden='true' />}
      {link.name}
    </>
  )
  const current = href =>
    asPath?.split(/[?#]/)[0] === href ? 'page' : undefined
  if (!link.subMenus?.length) {
    return (
      <SmartLink
        className='heo-menu-item'
        target={link.target}
        href={link.href}
        aria-current={current(link.href)}
      >
        {label}
      </SmartLink>
    )
  }

  return (
    <div
      className='relative'
      onPointerEnter={e => {
        if (e.pointerType === 'mouse') setHovered(true)
      }}
      onPointerLeave={e => {
        setHovered(false)
        if (
          !e.currentTarget.contains(document.activeElement) ||
          document.activeElement === trigger.current
        )
          setOpen(false)
      }}
      onBlur={e => {
        if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false)
      }}
      onKeyDown={e => {
        if (e.key === 'Escape') {
          setHovered(false)
          setOpen(false)
          trigger.current?.focus()
        }
      }}
    >
      <button
        type='button'
        className='heo-menu-item'
        ref={trigger}
        aria-expanded={expanded}
        aria-controls={id}
        onClick={() => {
          setHovered(false)
          setOpen(!open)
        }}
      >
        {label}
        <i className='fas fa-angle-down' aria-hidden='true' />
      </button>
      <ul
        id={id}
        hidden={!expanded}
        className='absolute left-1/2 -translate-x-1/2 top-full z-40 min-w-full p-2 rounded-xl shadow-lg border border-[var(--heo-line)] bg-[var(--heo-surface)]'
      >
        {link.subMenus.map(item => (
          <li key={item.id || item.href}>
            <SmartLink
              href={item.href}
              target={item.target || link.target}
              aria-current={current(item.href)}
              onClick={() => {
                setHovered(false)
                setOpen(false)
              }}
              className='heo-menu-item whitespace-nowrap w-full'
            >
              {item.icon && <i className={item.icon} aria-hidden='true' />}
              {item.title || item.name}
            </SmartLink>
          </li>
        ))}
      </ul>
    </div>
  )
}
