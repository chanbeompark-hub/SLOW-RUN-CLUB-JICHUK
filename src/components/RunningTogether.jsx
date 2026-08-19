const runningMoments = [
  {
    src: '/images/running/run-smile.jpg',
    alt: '달리며 환하게 웃는 러너',
    width: 720,
    height: 1080,
    label: '웃으며 달리기',
  },
  {
    src: '/images/running/run-ready.jpg',
    alt: '러닝을 준비하며 카메라를 바라보는 러너',
    width: 720,
    height: 1080,
    label: '내 페이스 준비',
  },
  {
    src: '/images/running/run-green.jpg',
    alt: '나무가 우거진 길에서 달리는 러너들',
    width: 720,
    height: 956,
    label: '몸의 신호 따라',
  },
  {
    src: '/images/running/run-together.jpg',
    alt: '여러 참가자와 같은 방향으로 달리는 러너',
    width: 720,
    height: 1080,
    label: '함께 이어가기',
  },
]

export function RunningTogether() {
  return (
    <section
      className="running-together reveal-section"
      aria-label="함께 달리는 순간"
    >
      <div className="running-together__intro">
        <p className="section-index">02 — REAL RUNNING MOMENTS</p>
        <h2 aria-label="함께 달리면, 천천히도 멀리 갑니다.">
          함께 달리면,
          <br />
          천천히도 <span>멀리 갑니다.</span>
        </h2>
        <p>
          1986피트니스 지축점에서 편안한 첫걸음부터 함께 이끌겠습니다.
          기록보다 꾸준함을, 경쟁보다 서로의 페이스를 먼저 생각합니다.
        </p>
      </div>

      <div className="running-together__gallery">
        {runningMoments.map((moment, index) => (
          <figure className="running-together__card" key={moment.src}>
            <div className="running-together__media">
              <img
                src={moment.src}
                alt={moment.alt}
                width={moment.width}
                height={moment.height}
                loading="lazy"
                decoding="async"
              />
              <span aria-hidden="true">0{index + 1}</span>
            </div>
            <figcaption>{moment.label}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  )
}
