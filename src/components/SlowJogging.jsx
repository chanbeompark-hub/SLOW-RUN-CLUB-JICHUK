export function SlowJogging({ principles }) {
  return (
    <section className="slow-section reveal-section" id="slow">
      <div className="section-heading">
        <p className="section-index">01 — WHY SLOW</p>
        <h2>속도를 낮추면,<br /><span>운동은 더 오래</span> 이어집니다.</h2>
        <p className="section-lead">
          슬로우 조깅은 잘 뛰는 사람만의 운동이 아닙니다. 오늘의 몸에 맞는 속도로,
          다음에도 다시 나올 수 있게 달리는 방법입니다.
        </p>
      </div>
      <ol className="principle-list" aria-label="슬로우 조깅 원칙">
        {principles.map((item) => (
          <li key={item.number}>
            <span className="principle-list__number">{item.number}</span>
            <h3>{item.title}</h3>
            <p>{item.body}</p>
          </li>
        ))}
      </ol>
      <p className="safety-note">
        <strong>몸의 신호를 먼저 확인해 주세요.</strong>
        통증이 있거나 기존 질환이 있다면 운동 전 전문가와 상담하고, 달리는 중 불편함이 생기면 즉시 속도를 낮추거나 멈춥니다.
      </p>
    </section>
  )
}
