import { getApplicationHref } from '../lib/applicationLink'

export function ApplicationLink({ url, className = '', children }) {
  const href = getApplicationHref(url)

  if (!href) {
    return (
      <span className={`${className} application-link is-disabled`} aria-disabled="true">
        신청서 준비 중
      </span>
    )
  }

  return (
    <a className={`${className} application-link`} href={href} target="_blank" rel="noreferrer">
      <span>{children}</span>
      <span className="application-link__arrow" aria-hidden="true">↗</span>
    </a>
  )
}
