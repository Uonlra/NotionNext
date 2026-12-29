import LazyImage from '@/components/LazyImage'
import { siteConfig } from '@/lib/config'
import SmartLink from '@/components/SmartLink'

export default function Logo({ siteInfo }) {
  return (
    <SmartLink href='/' className='heo-logo'>
      {siteInfo?.icon && (
        <LazyImage
          src={siteInfo.icon}
          width={24}
          height={24}
          alt={siteConfig('AUTHOR')}
          className='shrink-0 object-contain'
        />
      )}
      <span id='logo-text' className='truncate'>
        {siteConfig('TITLE') || siteConfig('AUTHOR')}
      </span>
    </SmartLink>
  )
}
