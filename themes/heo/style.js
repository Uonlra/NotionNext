/* eslint-disable react/no-unknown-property */
import CONFIG from './config'
import { siteConfig } from '@/lib/config'
import { themeConsoleStyle } from '@/lib/themeConsoleStyle'
import { useEffect } from 'react'
/**
 * 此处样式只对当前主题生效
 * 此处不支持tailwindCSS的 @apply 语法
 * @returns
 */
const Style = () => {
  const bgColor = siteConfig('HEO_COLOR_BG', CONFIG.HEO_COLOR_BG, CONFIG)
  const bgDarkColor = siteConfig(
    'HEO_COLOR_BG_DARK',
    CONFIG.HEO_COLOR_BG_DARK,
    CONFIG
  )

  useEffect(() => {
    const rootStyle = document.documentElement.style
    const previous = ['--heo-color-bg', '--heo-color-bg-dark'].map(name => ({
      name,
      value: rootStyle.getPropertyValue(name),
      priority: rootStyle.getPropertyPriority(name)
    }))
    // Keep previews after closing the palette, but reset them on theme changes.
    return () => {
      previous.forEach(({ name, value, priority }) => {
        if (value) rootStyle.setProperty(name, value, priority)
        else rootStyle.removeProperty(name)
      })
    }
  }, [])

  return (
    <style jsx global>{`
      #theme-heo {
        --heo-color-primary: ${CONFIG.HEO_COLOR_PRIMARY};
        --heo-color-primary-hover: ${CONFIG.HEO_COLOR_PRIMARY_HOVER};
        --heo-color-primary-text: ${CONFIG.HEO_COLOR_PRIMARY_TEXT};
        --heo-color-accent: ${CONFIG.HEO_COLOR_ACCENT};
        --heo-color-bg: ${bgColor};
        --heo-color-bg-dark: ${bgDarkColor};
        --heo-color-card: ${CONFIG.HEO_COLOR_CARD};
        --heo-color-card-dark: ${CONFIG.HEO_COLOR_CARD_DARK};
        --heo-color-card-muted: ${CONFIG.HEO_COLOR_CARD_MUTED};
        --heo-color-border: ${CONFIG.HEO_COLOR_BORDER};
        --heo-color-border-dark: ${CONFIG.HEO_COLOR_BORDER_DARK};
        --heo-color-text-light: ${CONFIG.HEO_COLOR_TEXT};
        --heo-color-text-secondary-light: ${CONFIG.HEO_COLOR_TEXT_SECONDARY};
        --heo-color-text-dark: #f3f4f6;
        --heo-color-text-secondary-dark: #d1d5db;
        --heo-color-text: var(--heo-color-text-light);
        --heo-color-text-secondary: var(--heo-color-text-secondary-light);
        --heo-gap: clamp(1rem, 1.55vw, 1.35rem);
        --heo-radius: 1.15rem;
        --heo-line: #e2e6f1;
        --heo-surface: var(--heo-color-card);
        --heo-subtle: #eff1ff;
        --heo-action: #5653d6;
        --heo-action: color-mix(in srgb, var(--heo-color-primary) 57%, #21118e);
        --heo-ink-accent: var(--heo-action);
        --heo-muted: #626b80;
        --heo-elevation: 0 4px 18px #23276606;
        font-weight: 400;
        background-color: var(--heo-color-bg);
        color: var(--heo-color-text);
      }

      .dark #theme-heo {
        --heo-color-text: var(--heo-color-text-dark);
        --heo-color-text-secondary: var(--heo-color-text-secondary-dark);
        --heo-surface: var(--heo-color-card-dark);
        --heo-line: #363b54;
        --heo-subtle: #303653;
        --heo-ink-accent: #b4baff;
        --heo-ink-accent: color-mix(in srgb, var(--heo-color-primary) 60%, #fff);
        --heo-muted: #b6bfd5;
        background-color: var(--heo-color-bg-dark);
      }

      html:not(.dark) #theme-heo .bg-white {
        background-color: var(--heo-color-card);
      }

      .dark #theme-heo .dark\:bg-\[\#18171d\] {
        background-color: var(--heo-color-bg-dark);
      }

      .dark #theme-heo .dark\:bg-\[\#1e1e1e\] {
        background-color: var(--heo-color-card-dark);
      }

      #theme-heo .bg-\[\#4f65f0\] {
        background-color: var(--heo-color-primary);
      }

      #theme-heo .bg-\[\#f1f3f8\] {
        background-color: var(--heo-color-card-muted);
      }

      #theme-heo .bg-indigo-600,
      #theme-heo .hover\:bg-indigo-600:hover {
        background-color: var(--heo-color-primary-hover);
      }

      .dark #theme-heo .dark\:bg-yellow-600,
      .dark #theme-heo .dark\:hover\:bg-yellow-600:hover {
        background-color: var(--heo-color-accent);
      }

      #theme-heo .text-white {
        color: var(--heo-color-primary-text);
      }

      html:not(.dark) #theme-heo .text-black {
        color: var(--heo-color-text);
      }

      html:not(.dark) #theme-heo .text-gray-600 {
        color: var(--heo-color-text-secondary);
      }

      #theme-heo .hover\:text-indigo-600:hover,
      #theme-heo .group:hover .group-hover\:text-indigo-600 {
        color: var(--heo-color-primary-hover);
      }

      #theme-heo .hover\:border-indigo-600:hover {
        border-color: var(--heo-color-border);
      }

      .dark #theme-heo .dark\:hover\:border-yellow-600:hover {
        border-color: var(--heo-color-border-dark);
      }

      .dark #theme-heo #notion-article pre[class*='language-'] {
        background: var(--heo-color-card-dark) !important;
      }

      .dark #theme-heo #notion-article .notion-external-block,
      #theme-heo.dark #notion-article .notion-external-block {
        background: var(--heo-color-card-dark) !important;
        border-color: var(--heo-color-border-dark) !important;
      }

      .dark #theme-heo #notion-article .notion-external-title,
      #theme-heo.dark #notion-article .notion-external-title {
        color: var(--heo-color-text-dark) !important;
      }

      .dark #theme-heo #notion-article .notion-external-subtitle,
      .dark #theme-heo #notion-article .notion-external-block-desc,
      #theme-heo.dark #notion-article .notion-external-subtitle,
      #theme-heo.dark #notion-article .notion-external-block-desc {
        color: var(--heo-color-text-secondary-dark) !important;
      }

      body {
        background-color: var(--heo-color-bg, ${bgColor});
      }

      html.dark body {
        background-color: var(--heo-color-bg-dark, ${bgDarkColor});
      }

      /* 公告栏中的字体固定白色 */
      #theme-heo #announcement-content .notion {
        color: white;
      }

      #theme-heo .heo-shell {
        width: min(100% - 3rem, 80rem);
        margin-inline: auto;
      }
      #theme-heo .heo-wide { max-width: 96rem; width: calc(100% - 2rem); }
      #theme-heo #container-inner { gap: var(--heo-gap); }
      #theme-heo #wrapper-outer { scroll-margin-top: 5rem; margin-bottom: 3rem; }
      #theme-heo :is(a, button, input, summary):focus-visible {
        outline: 3px solid var(--heo-color-primary);
        outline-offset: 3px;
      }
      #theme-heo .heo-skip {
        z-index: 70;
        position: fixed;
        top: .5rem;
        left: 1rem;
        color: white;
        background: var(--heo-action);
        padding: .6rem 1rem;
        border-radius: .6rem;
        transform: translateY(-150%);
      }
      #theme-heo .heo-skip:focus { transform: none; }
      #theme-heo .heo-header {
        position: sticky;
        z-index: 35;
        top: 0;
        background: var(--heo-surface);
        border-bottom: 1px solid var(--heo-line);
        margin-bottom: var(--heo-gap);
      }
      #theme-heo .heo-nav {
        min-height: 4.3rem;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 1rem;
      }
      #theme-heo .heo-logo {
        display: inline-flex;
        align-items: center;
        gap: .65rem;
        min-width: 0;
        font-size: 1.18rem;
        font-weight: 800;
        letter-spacing: -.025em;
      }
      #theme-heo .heo-menu, #theme-heo .heo-tools {
        display: flex;
        align-items: center;
        gap: .4rem;
      }
      #theme-heo .heo-tools { flex-shrink: 0; }
      #theme-heo .heo-menu { flex-wrap: wrap; justify-content: center; }
      #theme-heo .heo-menu-item {
        display: inline-flex;
        justify-content: center;
        align-items: center;
        gap: .5rem;
        padding: .6rem .95rem;
        border-radius: .7rem;
        font-weight: 550;
        font-size: .95rem;
      }
      #theme-heo .heo-menu-item i { font-size: .85em; }
      #theme-heo .heo-tool {
        display: inline-grid;
        place-items: center;
        width: 2.6rem;
        height: 2.6rem;
        border-radius: 50%;
      }
      #theme-heo .heo-tool[hidden] { display: none; }
      @media (min-width: 1140px) {
        #theme-heo .heo-back {
          position: fixed;
          right: 1rem;
          bottom: 2rem;
          color: var(--heo-ink-accent);
          background: var(--heo-surface);
          border: 1px solid var(--heo-line);
          box-shadow: 0 4px 12px #1518491f;
        }
      }
      #theme-heo :is(.heo-tool,.heo-menu-item) {
        transition: color .2s, background .2s;
      }
      #theme-heo :is(.heo-tool,.heo-menu-item):hover,
      #theme-heo .heo-menu-item[aria-current='page'],
      #theme-heo .heo-menu-item[aria-expanded='true'] {
        color: var(--heo-ink-accent);
        background: var(--heo-subtle);
      }
      #theme-heo .heo-progress {
        position: absolute;
        left: 0;
        bottom: -1px;
        height: 3px;
        width: 100%;
        transform-origin: left;
        transform: scaleX(0);
        background: linear-gradient(90deg, var(--heo-color-primary), var(--heo-color-primary-hover));
        pointer-events: none;
      }
      #theme-heo .heo-page-title {
        margin: .5rem 0 1.35rem;
        font-size: clamp(1.6rem, 3vw, 2.25rem);
        overflow-wrap: anywhere;
        line-height: 1.25;
        font-weight: 750;
      }
      #theme-heo .heo-topics { display: flex; flex-wrap: wrap; gap: .75rem; }
      #theme-heo .heo-topics li { max-width: 100%; }
      #theme-heo .heo-topics a {
        display: flex;
        gap: .7rem;
        align-items: center;
        padding: .85rem 1.1rem;
        background: var(--heo-surface);
        border: 1px solid var(--heo-line);
        border-radius: .9rem;
        overflow-wrap: anywhere;
      }
      #theme-heo .heo-topics a:hover { border-color: var(--heo-color-primary); }
      #theme-heo .heo-topics i, #theme-heo .heo-topics span { color: var(--heo-ink-accent); }
      #theme-heo .heo-topics span { font-size: .85rem; }
      @media (min-width: 960px) {
        #theme-heo .heo-menu-toggle { display: none; }
      }
      @media (max-width: 719px) {
        #theme-heo .heo-shell { width: calc(100% - 2rem); }
        #theme-heo .heo-reader { width: 100%; }
        #theme-heo .heo-nav { min-height: 3.75rem; gap: .25rem; }
        #theme-heo .heo-logo { font-size: 1rem; gap: .45rem; }
        #theme-heo .heo-logo img { width: 1.7rem; height: 1.7rem; }
        #theme-heo .heo-tools { gap: 0; }
        #theme-heo .heo-tool { width: 2.35rem; }
      }
      @media (prefers-reduced-motion: reduce) {
        #theme-heo *, #theme-heo *::before, #theme-heo *::after {
          animation-duration: .01ms !important;
          animation-iteration-count: 1 !important;
          transition-duration: .01ms !important;
          scroll-behavior: auto !important;
        }
      }

      ${themeConsoleStyle('heo', CONFIG)}
  `}</style>
  )
}

export { Style }
