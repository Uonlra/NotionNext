import SmartLink from '@/components/SmartLink'

export function MenuItemCollapse({ link }) {
  const label = (
    <>
      {link.icon && <i aria-hidden='true' className={link.icon + ' mr-3'} />}
      {link.name}
    </>
  )
  const itemClass =
    'block px-3 py-3 rounded-xl hover:bg-indigo-50 dark:hover:bg-indigo-950 break-words'
  if (!link.subMenus?.length) {
    return (
      <SmartLink href={link.href} target={link.target} className={itemClass}>
        {label}
      </SmartLink>
    )
  }
  return (
    <details>
      <summary className='px-3 py-3 cursor-pointer'>{label}</summary>
      <div className='pl-4 border-l ml-4'>
        {link.subMenus.map(item => (
          <SmartLink
            key={item.id || item.href}
            href={item.href}
            target={item.target || link.target}
            className={itemClass}
          >
            {item.icon && (
              <i className={item.icon + ' mr-3'} aria-hidden='true' />
            )}
            {item.title || item.name}
          </SmartLink>
        ))}
      </div>
    </details>
  )
}
