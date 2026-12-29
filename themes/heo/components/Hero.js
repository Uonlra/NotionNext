import SmartLink from '@/components/SmartLink'
import { siteConfig } from '@/lib/config'
import { useGlobal } from '@/lib/global'
import { useState } from 'react'
import CONFIG from '../config'
import { getFeaturedPosts, postHref } from './postLinks'
import RandomPostButton from './RandomPostButton'
import styles from './Hero.module.css'

const config = key => siteConfig(key, null, CONFIG)

export default function Hero(props) {
  const { locale } = useGlobal()
  if (!config('HEO_HOME_BANNER_ENABLE')) {
    return <h1 className='sr-only'>{siteConfig('TITLE')}</h1>
  }
  const reverse = config('HEO_HERO_REVERSE')
  const links = [1, 2, 3]
    .map(n => config('HEO_HERO_CATEGORY_' + n))
    .filter(link => {
      if (!link?.title || !link.url) return false
      // Don't link to sample tags that aren't in this database.
      if (!link.url.startsWith('/tag/') || !Array.isArray(props.tagOptions))
        return true
      const tag = link.url.slice(5)
      return props.tagOptions.some(
        ({ name }) => name === tag || encodeURIComponent(name) === tag
      )
    })

  return (
    <div id='hero-wrapper' className='heo-shell'>
      <div id='hero' className={styles.hero} data-reverse={reverse}>
        <section className={styles.intro}>
          <div className={styles.copy}>
            <p className={styles.domain}>{config('HEO_HERO_TITLE_3')}</p>
            <h1>
              {config('HEO_HERO_TITLE_1')}
              <span>{config('HEO_HERO_TITLE_2')}</span>
            </h1>
            <div className={styles.actions}>
              <RandomPostButton {...props} className={styles.shuffle}>
                {config('HEO_HERO_COVER_TITLE') || locale.MENU.WALK_AROUND}
              </RandomPostButton>
              {links.length ? (
                links.map(link => (
                  <SmartLink key={link.url} href={link.url}>
                    {link.title}
                  </SmartLink>
                ))
              ) : (
                <SmartLink href='/archive'>
                  {locale.NAV.ARCHIVE}
                  <i className='fa-solid fa-arrow-right' aria-hidden='true' />
                </SmartLink>
              )}
            </div>
          </div>
          <SkillIcons />
        </section>
        <Featured {...props} />
      </div>
    </div>
  )
}

function SkillIcons() {
  const groups = config('HEO_GROUP_ICONS')
  if (!Array.isArray(groups)) return null
  return (
    <div aria-hidden='true' className={styles.icons}>
      {groups.slice(0, 6).map((pair, i) => (
        <div key={i} className={styles.pair}>
          {[1, 2].map(
            n =>
              pair?.['img_' + n] && (
                <span key={n} style={{ backgroundColor: pair['color_' + n] }}>
                  {/* Small, local decorative icons never compete with the article cover. */}
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={pair['img_' + n]}
                    width='44'
                    height='44'
                    alt=''
                    loading='lazy'
                    decoding='async'
                    fetchpriority='low'
                  />
                </span>
              )
          )}
        </div>
      ))}
    </div>
  )
}

function Featured(props) {
  const { locale } = useGlobal()
  const [index, setIndex] = useState(0)
  const tag = config('HEO_HERO_RECOMMEND_POST_TAG')
  const posts = getFeaturedPosts(
    props,
    tag,
    config('HEO_HERO_RECOMMEND_POST_SORT_BY_UPDATE_TIME')
  )
  const cover = props.siteInfo?.pageCover
  const slides = posts.map(post => ({
    title: post.title,
    label:
      tag && post.tags?.includes(tag)
        ? locale.COMMON.RECOMMEND_POSTS
        : locale.COMMON.LATEST_POSTS,
    href: postHref(post, siteConfig('SUB_PATH', '')),
    image: post.pageCoverThumbnail || cover
  }))
  if (
    config('HEO_HERO_RECOMMEND_COVER_ENABLE') &&
    config('HEO_HERO_TITLE_LINK')
  ) {
    slides.unshift({
      title: config('HEO_HERO_TITLE_5'),
      label: config('HEO_HERO_TITLE_4'),
      href: config('HEO_HERO_TITLE_LINK'),
      image: cover
    })
  }
  if (!slides.length) return null
  const current = index % slides.length
  const slide = slides[current]
  const step = delta =>
    setIndex(i => (i + delta + slides.length) % slides.length)
  return (
    <section
      className={styles.feature}
      aria-label={locale.COMMON.RECOMMEND_POSTS}
    >
      <SmartLink href={slide.href} className={styles.poster}>
        {slide.image && (
          /* eslint-disable-next-line @next/next/no-img-element */
          <img
            key={slide.image}
            className={styles.cover}
            src={slide.image}
            alt=''
            fetchpriority='high'
            decoding='async'
            onError={event => {
              event.currentTarget.hidden = true
            }}
          />
        )}
        <div className={styles.caption} aria-live='polite' aria-atomic='true'>
          <span>{slide.label}</span>
          <h2>{slide.title}</h2>
        </div>
      </SmartLink>
      {slides.length > 1 && (
        <div className={styles.controls}>
          <span>
            {String(current + 1).padStart(2, '0')} /{' '}
            {String(slides.length).padStart(2, '0')}
          </span>
          <button
            type='button'
            onClick={() => step(-1)}
            aria-label={locale.COMMON.PREV_POST}
          >
            <i className='fa-solid fa-chevron-left' aria-hidden='true' />
          </button>
          <button
            type='button'
            onClick={() => step(1)}
            aria-label={locale.COMMON.NEXT_POST}
          >
            <i className='fa-solid fa-chevron-right' aria-hidden='true' />
          </button>
        </div>
      )}
    </section>
  )
}
