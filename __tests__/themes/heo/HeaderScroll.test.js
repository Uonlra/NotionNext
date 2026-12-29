import { act, fireEvent, render, screen } from '@testing-library/react'
import { siteConfig } from '@/lib/config'
import Header from '@/themes/heo/components/Header'

jest.mock('@/lib/config', () => ({ siteConfig: jest.fn() }))
jest.mock('@/lib/global', () => ({
  useGlobal: () => ({ locale: require('@/lib/lang/zh-CN').default })
}))
jest.mock('@/themes/heo/components/Logo', () => () => null)
jest.mock('@/themes/heo/components/RandomPostButton', () => () => null)
jest.mock('@/themes/heo/components/SlideOver', () => () => null)
jest.mock('@/themes/heo/components/SearchButton', () => () => null)
jest.mock('@/themes/heo/components/FloatTocButton', () => () => null)
jest.mock('@/themes/heo/components/MenuListTop', () => ({
  MenuListTop: () => <nav>导航</nav>
}))

const initialY = window.scrollY

beforeEach(() => {
  jest.useFakeTimers()
  window.scrollY = 0
  const config = { AUTHOR: 'Uonlra', BIO: '个人签名', HEO_WIDGET_TO_TOP: true }
  siteConfig.mockImplementation(key => config[key])
  jest
    .spyOn(document.documentElement, 'scrollHeight', 'get')
    .mockReturnValue(window.innerHeight + 1000)
})

afterEach(() => {
  window.scrollY = initialY
  jest.restoreAllMocks()
  jest.useRealTimers()
})

function scroll(y) {
  window.scrollY = y
  fireEvent.scroll(window)
  act(() => jest.advanceTimersByTime(20))
}

it('keeps the header fixed in both directions and resets the menu at the top', () => {
  render(<Header />)
  const header = screen.getByRole('banner')
  expect(header).not.toHaveAttribute('data-scroll')
  expect(screen.getByText('Uonlra | 个人签名')).toBeInTheDocument()
  expect(screen.queryByRole('heading')).toBeNull()

  scroll(90)
  expect(header).toHaveAttribute('data-scroll', 'down')
  expect(screen.getByRole('button', { name: '回到顶部' })).toHaveTextContent(
    '9'
  )

  fireEvent.resize(window)
  act(() => jest.advanceTimersByTime(20))
  expect(header).toHaveAttribute('data-scroll', 'down')
  scroll(50)
  expect(header).toHaveAttribute('data-scroll', 'up')
  scroll(0.5)
  expect(header).toHaveAttribute('data-scroll', 'up')
  expect(screen.getByRole('button', { name: '回到顶部' })).toBeVisible()
  scroll(0)
  expect(header).not.toHaveAttribute('data-scroll')
  expect(screen.queryByRole('button', { name: '回到顶部' })).toBeNull()
})

it('restores a scrolled page with a title fallback even without a progress button', () => {
  window.scrollY = 300
  siteConfig.mockImplementation(key => (key === 'TITLE' ? '个人博客' : false))
  render(<Header />)
  expect(screen.getByRole('banner')).toHaveAttribute('data-scroll', 'down')
  expect(screen.getByTitle('个人博客')).toHaveTextContent(/^个人博客$/)
  expect(screen.queryByRole('button', { name: '回到顶部' })).toBeNull()
  scroll(240)
  expect(screen.getByRole('banner')).toHaveAttribute('data-scroll', 'up')
})

it('clamps progress, scrolls to the top, and cancels the pending update on unmount', () => {
  const scrollTo = jest.spyOn(window, 'scrollTo').mockImplementation(() => {})
  const { unmount } = render(<Header />)
  scroll(1200)
  const back = screen.getByRole('button', { name: '回到顶部' })
  expect(back).toHaveAttribute('title', '回到顶部 · 100%')
  fireEvent.click(back)
  expect(scrollTo).toHaveBeenCalledWith(expect.objectContaining({ top: 0 }))
  fireEvent.scroll(window)
  unmount()
  expect(jest.getTimerCount()).toBe(0)
})
