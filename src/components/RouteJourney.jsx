export function RouteJourney({ route, steps }) {
  return (
    <section className="route-section reveal-section" id="route">
      <div className="route-section__intro">
        <div>
          <p className="section-index section-index--light">02 — OUR ROUTE</p>
          <h2>지축에서 삼송 방향,<br /><span>창릉천 약 3km.</span></h2>
        </div>
        <dl className="route-facts">
          <div><dt>MEET</dt><dd>지축역 인근 창릉천</dd></div>
          <div><dt>COURSE</dt><dd>{route.course} · {route.distance}</dd></div>
          <div><dt>PACE</dt><dd>{route.pace}</dd></div>
        </dl>
      </div>
      <ol className="journey-list" aria-label="슬로우 조깅 진행 순서">
        {steps.map((step) => (
          <li key={step.number}>
            <div className="journey-list__marker"><span>{step.number}</span></div>
            <p className="journey-list__label">{step.label}</p>
            <h3>{step.title}</h3>
            <p>{step.body}</p>
          </li>
        ))}
      </ol>
    </section>
  )
}
