import { ApplicationLink } from './ApplicationLink'

export function Footer({ config }) {
  return (
    <footer className="site-footer">
      <div className="site-footer__main">
        <p>RUN EASY. KEEP GOING.</p>
        <h2>빨리보다 오래.<br /><span>혼자보다 함께.</span></h2>
        <ApplicationLink className="button button--primary" url={config.applicationUrl}>
          첫 슬로우 조깅 신청하기
        </ApplicationLink>
      </div>
      <div className="site-footer__bottom">
        <p><strong>1986 FITNESS</strong> · 지축 슬로우 조깅 커뮤니티</p>
        <a href="#top">BACK TO TOP ↑</a>
      </div>
    </footer>
  )
}
