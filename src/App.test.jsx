import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import App from './App'
import { ApplicationLink } from './components/ApplicationLink'

describe('slow jogging landing page', () => {
  it('communicates the promise, route, audience, and contact flow', () => {
    render(<App />)

    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(
      '천천히 달려도, 우리는 계속 달립니다.',
    )
    expect(
      screen.getByRole('heading', { level: 2, name: /지축에서 삼송 방향/ }),
    ).toBeInTheDocument()
    expect(screen.getByText(/회원 우선/)).toBeInTheDocument()
    expect(screen.getAllByText(/문자로 개별 안내/).length).toBeGreaterThan(0)
  })

  it('opens the public Naver Form safely from every active CTA', () => {
    render(<App />)

    const links = screen.getAllByRole('link', { name: /슬로우 조깅 신청/ })
    expect(links.length).toBeGreaterThanOrEqual(2)
    for (const link of links) {
      expect(link).toHaveAttribute(
        'href',
        'https://form.naver.com/response/1FOHds8DVml',
      )
      expect(link).toHaveAttribute('target', '_blank')
      expect(link).toHaveAttribute('rel', 'noreferrer')
    }
  })

  it('exposes all four running steps as an ordered list', () => {
    render(<App />)

    const list = screen.getByRole('list', { name: '슬로우 조깅 진행 순서' })
    expect(list.querySelectorAll('li')).toHaveLength(4)
  })

  it('renders a clear unavailable state for a missing form URL', () => {
    render(<ApplicationLink url="">첫 슬로우 조깅 신청하기</ApplicationLink>)

    expect(screen.queryByRole('link')).not.toBeInTheDocument()
    expect(screen.getByText('신청서 준비 중')).toHaveAttribute('aria-disabled', 'true')
  })

  it('shows the real Jichuk cardio zone exactly once as branch proof', () => {
    render(<App />)

    const branchPhotos = screen.getAllByRole('img', {
      name: '1986피트니스 지축점 유산소존',
    })
    expect(branchPhotos).toHaveLength(1)
    expect(branchPhotos[0]).toHaveAttribute('src', '/images/jichuk-cardio-zone.jpg')
    expect(
      screen.getByRole('heading', {
        level: 2,
        name: /익숙한 유산소존에서 몸을 깨우고, 창릉천으로\./,
      }),
    ).toBeInTheDocument()
  })

  it('shows four real running moments as compact participation proof', () => {
    render(<App />)

    const gallery = screen.getByRole('region', { name: '함께 달리는 순간' })
    const runningPhotos = gallery.querySelectorAll('img')

    expect(runningPhotos).toHaveLength(4)
    expect(new Set([...runningPhotos].map((photo) => photo.getAttribute('src'))).size).toBe(4)
    expect(
      screen.getByRole('heading', {
        level: 2,
        name: '함께 달리면, 천천히도 멀리 갑니다.',
      }),
    ).toBeInTheDocument()
    for (const photo of runningPhotos) {
      expect(photo).toHaveAccessibleName()
      expect(photo).toHaveAttribute('loading', 'lazy')
    }
  })

  it('keeps the four main story sections in a unique reading order', () => {
    render(<App />)

    const sectionNumbers = [...document.querySelectorAll('.section-index')].map(
      (label) => label.textContent.trim().slice(0, 2),
    )

    expect(sectionNumbers).toEqual(['01', '02', '03', '04'])
  })
})
