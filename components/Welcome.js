const STATS = [
  { big: "Over 4", small: "Decades", sub: "of Experience" },
  { big: "2030", sub: "Vision, leading Dubai into the smart future" },
  { big: "7", sub: "Companies, from interior solutions to facilities management" },
  { big: "736.9m", arrow: true, sub: "Total revenue 2025" },
  { big: "4.80bn", arrow: true, sub: "Total assets (Dec 2025)" },
];

export default function Welcome() {
  return (
    <section className="welcome pad">
      <div className="container">
        <div className="welcome-head">
          <h2 className="serif">Welcome To Bismillah Golden Homes</h2>
          <p>
            From communities and neighborhoods to landmarks, our work is about
            shaping moments, memories and lasting connections.
          </p>
        </div>

        <div className="stats-row">
          {STATS.map((s, i) => (
            <div className="stat" key={i}>
              <div className="stat-big serif">
                {s.arrow && <span className="stat-arrow">↗</span>}
                {s.big}
                {s.small && <em className="stat-small"> {s.small}</em>}
              </div>
              <p className="stat-sub">{s.sub}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
