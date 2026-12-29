import SmartLink from '@/components/SmartLink'
import { siteConfig } from '@/lib/config'
import { useGlobal } from '@/lib/global'
import dynamic from 'next/dynamic'
import { useRef } from 'react'

const AlgoliaSearchModal = dynamic(
  () => import('@/components/AlgoliaSearchModal'),
  { ssr: false }
)

export default function SearchButton(props) {
  const { locale } = useGlobal()
  const searchModal = useRef(null)
  const label = locale.NAV.SEARCH
  const icon = <i className='fa-solid fa-magnifying-glass' aria-hidden='true' />
  if (!siteConfig('ALGOLIA_APP_ID')) {
    return (
      <SmartLink
        href='/search'
        title={label}
        aria-label={label}
        className='heo-tool'
      >
        {icon}
      </SmartLink>
    )
  }

  return (
    <>
      <button
        type='button'
        onClick={() => searchModal.current?.openSearch()}
        title={label}
        aria-label={label}
        className='heo-tool'
      >
        {icon}
      </button>
      <AlgoliaSearchModal cRef={searchModal} {...props} />
    </>
  )
}
