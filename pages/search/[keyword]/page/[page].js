import BLOG from '@/blog.config'
import { siteConfig } from '@/lib/config'
import { getSearchProps } from '@/lib/db/searchPosts'
import { DynamicLayout } from '@/themes/theme'

export default function Search(props) {
  const theme = siteConfig('THEME', BLOG.THEME, props.NOTION_CONFIG)
  return (
    <DynamicLayout
      theme={theme}
      layoutName='LayoutSearch'
      {...props}
      currentSearch={props.keyword}
    />
  )
}

export async function getStaticProps(context) {
  return getSearchProps(context)
}

export function getStaticPaths() {
  return {
    paths: [{ params: { keyword: 'NotionNext', page: '1' } }],
    fallback: process.env.EXPORT === 'true' ? false : 'blocking'
  }
}
