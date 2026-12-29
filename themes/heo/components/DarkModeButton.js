import { useGlobal } from '@/lib/global'
import { Moon, Sun } from '@/components/HeroIcons'
import { useImperativeHandle } from 'react'

export default function DarkModeButton({ cRef, className = '' }) {
  const { isDarkMode, toggleDarkMode, locale } = useGlobal()
  useImperativeHandle(cRef, () => ({ handleChangeDarkMode: toggleDarkMode }))
  const label = isDarkMode ? locale.MENU.LIGHT_MODE : locale.MENU.DARK_MODE
  return (
    <button
      type='button'
      id='darkModeButton'
      title={label}
      aria-label={label}
      aria-pressed={isDarkMode}
      onClick={() => toggleDarkMode()}
      className={`heo-tool heo-mode ${className}`}
    >
      <span aria-hidden='true' className='heo-mode-thumb'>
        {isDarkMode ? <Moon /> : <Sun />}
      </span>
    </button>
  )
}
