const MILESTONES = [
  {
    year: "1992",
    title: "Al Loze Villas",
    tag: "The foundational milestone",
    text:
      "The foundational milestone that marked the beginning of our journey in luxury residential and commercial developments. Al Loze Villas, launched in 1992, stands as Bismillah Golden Homes’ very first project and the cornerstone of our enduring legacy.",
  },
  {
    year: "2002",
    title: "UP Tower — S. Zayed Road",
    text:
      "Our story began with an epic and ambitious vision. From the beginning, we were devoted to becoming a pioneer in the property development sector, growing into one of the most trusted names in residential and commercial developments in the UAE.",
  },
  {
    year: "2009",
    title: "The Ritz Carlton",
    text:
      "Bismillah Golden Homes brought to life a landmark that redefined luxury living in Dubai — an iconic development embodying timeless elegance, world-class hospitality, and the enduring vision that has shaped our legacy.",
  },
  {
    year: "2011",
    title: "Index Tower — An Icon In The Sky",
    text:
      "A pioneering vision realised. From the beginning we were devoted to becoming a pioneer in the property development sector, and the Index Tower stands as a testament to that ambition.",
  },
  {
    year: "2017",
    title: "A legacy of vision",
    text:
      "Our story began with an epic and ambitious vision. From the beginning, we were devoted to becoming a pioneer in the property development sector.",
  },
];

export default function Legacy() {
  return (
    <section className="legacy pad">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">Our Legacy</span>
          <h2 className="serif" style={{ marginTop: 14 }}>
            Four decades of shaping Dubai
          </h2>
        </div>

        <div className="timeline">
          {MILESTONES.map((m, i) => (
            <article className="milestone" key={m.year}>
              <div className="milestone-year serif">{m.year}</div>
              <div className="milestone-body">
                {m.tag && <span className="eyebrow">{m.tag}</span>}
                <h3 className="serif">{m.title}</h3>
                <p>{m.text}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
