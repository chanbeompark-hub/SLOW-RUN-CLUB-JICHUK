import { ApplicationLink } from './ApplicationLink'

function CourseLine({ route }) {
  return (
    <figure className="course-line" aria-label="지축에서 삼송 방향으로 이어지는 약 3km 창릉천 코스">
      <div className="course-line__meta">
        <span>CHANGNEUNGCHEON</span>
        <strong>3.0 KM</strong>
      </div>
      <svg viewBox="0 0 560 260" role="img" aria-labelledby="course-title course-desc">
        <title id="course-title">지축에서 삼송 방향으로 이어지는 슬로우 조깅 코스</title>
        <desc id="course-desc">창릉천을 따라 약 3km를 편안한 속도로 이동하는 예정 코스</desc>
        <path className="course-grid" d="M22 56H538M22 130H538M22 204H538" />
        <path
          id="route-path"
          className="route-path"
          d="M34 190 C108 152 138 72 220 98 S340 208 420 142 S476 72 530 58"
        />
        <circle className="route-start" cx="34" cy="190" r="10" />
        <circle className="route-end" cx="530" cy="58" r="13" />
        <circle className="moving-dot" r="7">
          <animateMotion
            dur="4.8s"
            repeatCount="indefinite"
            path="M34 190 C108 152 138 72 220 98 S340 208 420 142 S476 72 530 58"
          />
        </circle>
      </svg>
      <div className="course-line__labels" aria-hidden="true">
        <span><b>START</b>{route.start}</span>
        <span><b>KEEP YOUR PACE</b>{route.pace}</span>
        <span><b>DIRECTION</b>{route.destination}</span>
      </div>
    </figure>
  )
}

export function Hero({ config }) {
  return (
    <section className="hero" id="top">
      <div className="hero__inner">
        <div className="hero__copy">
          <p className="eyebrow hero-sequence sequence-1">{config.hero.eyebrow}</p>
          <p className="hero__tension hero-sequence sequence-2">{config.hero.tension}</p>
          <h1 className="hero-sequence sequence-3">
            천천히 달려도,{' '}<br />
            우리는 <em>계속</em>{' '}<br />
            달립니다.
          </h1>
          <p className="hero__description hero-sequence sequence-4">{config.hero.description}</p>
          <div className="hero__actions hero-sequence sequence-5">
            <ApplicationLink className="button button--primary" url={config.applicationUrl}>
              첫 슬로우 조깅 신청하기
            </ApplicationLink>
            <a className="text-link" href="#slow">우리가 달리는 방식 <span aria-hidden="true">↓</span></a>
          </div>
        </div>
        <CourseLine route={config.route} />
      </div>
      <div className="hero__ticker" aria-hidden="true">
        <span>SLOW IS STILL MOVING</span>
        <i>●</i>
        <span>RUN EASY · RUN LONG</span>
        <i>●</i>
        <span>JICHUK TO SAMSONG</span>
      </div>
    </section>
  )
}
