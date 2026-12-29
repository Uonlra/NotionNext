import { useGlobal } from '@/lib/global'
import SmartLink from '@/components/SmartLink'

export default function BlogPostListEmpty({ currentSearch }) {
  const { locale } = useGlobal()
  return (
    <div className='rounded-2xl border border-[var(--heo-line)] bg-[var(--heo-surface)] p-12 text-center break-words'>
      <p>
        {currentSearch ? locale.COMMON.NO_RESULTS_FOUND : locale.COMMON.NO_MORE}
      </p>
      <SmartLink
        className='inline-block mt-4 font-medium text-[var(--heo-ink-accent)] hover:underline'
        href='/archive'
      >
        {locale.NAV.ARCHIVE} →
      </SmartLink>
    </div>
  )
}
