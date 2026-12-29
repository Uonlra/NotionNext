import { useGlobal } from '@/lib/global'
import { Dialog, Transition } from '@headlessui/react'
import { useRouter } from 'next/router'
import { Fragment, useEffect, useImperativeHandle, useState } from 'react'
import { MenuListSide } from './MenuListSide'
import TagGroups from './TagGroups'

export default function SlideOver({ cRef, ...props }) {
  const [open, setOpen] = useState(false)
  const { locale } = useGlobal()
  const router = useRouter()

  useImperativeHandle(cRef, () => ({
    toggleSlideOvers: () => setOpen(value => !value)
  }))
  useEffect(() => {
    setOpen(false)
  }, [router.asPath])

  return (
    <Transition.Root show={open} as={Fragment}>
      <Dialog className='relative z-50' onClose={setOpen}>
        <div className='fixed inset-0 bg-slate-950/40' aria-hidden='true' />
        <Transition.Child
          as={Fragment}
          enter='transition-transform duration-200 motion-reduce:transition-none'
          enterFrom='translate-x-full'
          enterTo='translate-x-0'
          leave='transition-transform duration-150 motion-reduce:transition-none'
          leaveFrom='translate-x-0'
          leaveTo='translate-x-full'
        >
          <Dialog.Panel
            onClick={event => {
              if (event.target.closest('a')) setOpen(false)
            }}
            className='fixed inset-y-0 right-0 w-[min(21rem,88vw)] bg-white text-slate-800 dark:bg-[#21253a] dark:text-slate-100 overflow-y-auto p-5 shadow-xl'
          >
            <div className='flex items-center justify-between mb-3'>
              <Dialog.Title className='text-lg font-bold'>
                {locale.NAV.NAVIGATOR}
              </Dialog.Title>
              <button
                type='button'
                className='w-11 h-11 text-xl'
                aria-label='关闭导航'
                onClick={() => setOpen(false)}
              >
                <i aria-hidden='true' className='fas fa-xmark' />
              </button>
            </div>
            <MenuListSide {...props} />
            {props.tagOptions?.length > 0 && (
              <section className='mt-6 pt-5 border-t dark:border-slate-600'>
                <h3 className='mb-4 font-semibold'>{locale.COMMON.TAGS}</h3>
                <TagGroups tags={props.tagOptions} />
              </section>
            )}
          </Dialog.Panel>
        </Transition.Child>
      </Dialog>
    </Transition.Root>
  )
}
