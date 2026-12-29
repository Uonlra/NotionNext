import SmartLink from '@/components/SmartLink'
import { useGlobal } from '@/lib/global'
import SearchInput from './SearchInput'
import TagGroups from './TagGroups'

export default function SearchNav({
  currentSearch,
  staticSearch,
  tagOptions,
  categoryOptions
}) {
  const { locale } = useGlobal()
  return (
    <>
      <SearchInput currentSearch={currentSearch} staticSearch={staticSearch} />
      {!currentSearch && (
        <>
          {categoryOptions?.length > 0 && (
            <section>
              <h2 className='mb-4 text-xl font-semibold'>
                {locale.COMMON.CATEGORY}
              </h2>
              <ul className='heo-topics'>
                {categoryOptions.map(category => (
                  <li key={category.name}>
                    <SmartLink
                      href={`/category/${encodeURIComponent(category.name)}`}
                    >
                      {category.name}
                      <span>{category.count}</span>
                    </SmartLink>
                  </li>
                ))}
              </ul>
            </section>
          )}
          {tagOptions?.length > 0 && (
            <section className='mt-8'>
              <h2 className='mb-4 text-xl font-semibold'>
                {locale.COMMON.TAGS}
              </h2>
              <TagGroups tags={tagOptions} />
            </section>
          )}
        </>
      )}
    </>
  )
}
