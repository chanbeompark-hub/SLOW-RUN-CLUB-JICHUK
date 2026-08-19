import { ApplicationLink } from './ApplicationLink'

export function Header({ config }) {
  return (
    <header className="site-header">
      <a className="brand" href="#top" aria-label="1986 슬로우 런 클럽 홈">
        <strong>1986</strong>
        <span>SLOW RUN CLUB</span>
        <small>JICHUK</small>
      </a>
      <nav className="header-nav" aria-label="주요 메뉴">
        <a href="#slow">슬로우 조깅</a>
        <a href="#route">3KM 코스</a>
        <a href="#session">첫 세션</a>
      </nav>
      <ApplicationLink className="header-apply" url={config.applicationUrl}>
        참가 신청
      </ApplicationLink>
    </header>
  )
}
