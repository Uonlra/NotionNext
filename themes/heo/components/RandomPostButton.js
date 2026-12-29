import { siteConfig } from '@/lib/config'
import { useGlobal } from '@/lib/global'
import { useRouter } from 'next/router'
import { postHref } from './postLinks'

export default function RandomPostButton({
  allNavPages,
  latestPosts,
  posts,
  children,
  className
}) {
  const router = useRouter()
  const { locale } = useGlobal()
  const articles = allNavPages?.length
    ? allNavPages
    : latestPosts?.length
      ? latestPosts
      : posts
  if (!articles?.some(post => postHref(post))) return null

  function handleClick() {
    const subPath = siteConfig('SUB_PATH', '')
    const links = articles.map(post => postHref(post, subPath)).filter(Boolean)
    const alternatives = links.filter(
      href => href !== router.asPath.split(/[?#]/)[0]
    )
    const choices = alternatives.length ? alternatives : links
    router.push(choices[Math.floor(Math.random() * choices.length)])
  }

  return (
    <button
      type='button'
      title={locale.MENU.WALK_AROUND}
      aria-label={children ? undefined : locale.MENU.WALK_AROUND}
      className={className || 'heo-tool'}
      onClick={handleClick}
    >
      <i
        className={children ? 'fa-solid fa-shuffle' : 'fa-solid fa-podcast'}
        aria-hidden='true'
      />
      {children}
    </button>
  )
}
