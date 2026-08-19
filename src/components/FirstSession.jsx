import { ApplicationLink } from './ApplicationLink'

export function FirstSession({ config }) {
  return (
    <section className="session-section reveal-section" id="session">
      <div className="session-section__headline">
        <p className="section-index">04 — FIRST SESSION</p>
        <h2>첫 3km,<br />같이 갈까요?</h2>
        <p>첫 세션 참가자를 미리 모집합니다. 신청서에 연락처를 남겨주시면 날짜와 시간을 문자로 개별 안내드립니다.</p>
      </div>
      <div className="session-board">
        <div className="session-board__status">
          <span className="status-dot" aria-hidden="true" />
          {config.session.label}
        </div>
        <dl>
          <div><dt>일정</dt><dd>{config.session.schedule}</dd></div>
          <div><dt>집결</dt><dd>{config.session.meeting}</dd></div>
          <div><dt>코스</dt><dd>{config.route.course} · {config.route.distance}</dd></div>
          <div><dt>대상</dt><dd>{config.session.eligibility}</dd></div>
          <div><dt>난이도</dt><dd>{config.session.level}</dd></div>
        </dl>
        <ApplicationLink className="button button--dark" url={config.applicationUrl}>
          첫 슬로우 조깅 신청하기
        </ApplicationLink>
        <p className="external-note">네이버폼이 새 창에서 열립니다 · 일정은 문자로 개별 안내</p>
      </div>
    </section>
  )
}
