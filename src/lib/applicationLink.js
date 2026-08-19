export function getApplicationHref(value) {
  if (typeof value !== 'string' || value.trim() === '') return null

  try {
    const url = new URL(value)
    const isPublicNaverForm =
      url.protocol === 'https:' &&
      url.hostname === 'form.naver.com' &&
      /^\/response\/[^/]+\/?$/.test(url.pathname) &&
      url.username === '' &&
      url.password === ''

    return isPublicNaverForm ? url.href.replace(/\/$/, '') : null
  } catch {
    return null
  }
}
