import { describe, expect, it } from 'vitest'
import { siteConfig } from './site'
import { getApplicationHref } from '../lib/applicationLink'

describe('site configuration', () => {
  it('uses the public Naver Form response URL', () => {
    expect(getApplicationHref(siteConfig.applicationUrl)).toBe(
      'https://form.naver.com/response/1FOHds8DVml',
    )
    expect(siteConfig.applicationUrl).not.toContain('/edit/')
  })

  it.each(['', 'not-a-url', 'http://form.naver.com/response/example'])(
    'disables unsafe application value %s',
    (value) => expect(getApplicationHref(value)).toBeNull(),
  )

  it('keeps unconfirmed schedule facts explicit', () => {
    expect(siteConfig.session.schedule).toBe('신청 후 문자 안내')
    expect(siteConfig.route.distance).toContain('약 3km')
  })
})
