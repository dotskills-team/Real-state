const STATS = [
  { n: "06", l: "Integrated Communities" },
  { n: "11,630", l: "Residential Units" },
  { n: "35M", l: "Sq Ft Land Area" },
];

export default function DiscoverMotorCity() {
  return (
    <section className="discover pad">
      <div className="container discover-inner">
        <div className="discover-copy">
          <span className="eyebrow">Discover Motor City</span>
          <h2 className="serif">
            A unique destination in Dubai for living, business, sport and leisure
          </h2>
          <p>
            Being developed over a land area of approximately 35,338,575 square
            feet, Motor City is a project with a vision to create a unique
            destination in Dubai — one that brings together residential,
            business, sports and leisure avenues within a single, connected
            masterplan.
          </p>

          <div className="discover-stats">
            {STATS.map((s) => (
              <div className="d-stat" key={s.n}>
                <div className="d-n serif">{s.n}</div>
                <div className="d-l">{s.l}</div>
              </div>
            ))}
          </div>

          <a href="#" className="btn btn-outline-light" style={{ marginTop: 10 }}>
            Explore Motor City
          </a>
        </div>

        <div className="discover-map">
          <div className="map-canvas">
            <span className="map-pin pin1" />
            <span className="map-pin pin2" />
            <span className="map-pin pin3" />
            <span className="map-pin pin4" />
            <span className="map-pin pin5" />
            <span className="map-label">Motor City Masterplan</span>
          </div>
          <ul className="map-legend">
            <li><i className="lg lg1" /> Education</li>
            <li><i className="lg lg2" /> Medical</li>
            <li><i className="lg lg3" /> Shopping</li>
            <li><i className="lg lg4" /> Hotel</li>
            <li><i className="lg lg5" /> Leisure</li>
          </ul>
        </div>
      </div>
    </section>
  );
}
