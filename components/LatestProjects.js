import { ArrowRight, Play } from "./Icons";
const PROJECTS = [
  {
    no: "01",
    kicker: "A New Chapter of Modern Living",
    name: "Takaya",
    loc: "Motor City, Dubai",
    date: "Q4 2027",
    type: "Residences",
    link: "Watch Takaya Time-lapse",
    img: "/launches/takaya.webp",
    logo: "/launches/takaya-logo.webp",
  },
  {
    no: "02",
    kicker: "A new heartbeat is about to awaken the city",
    name: "Mirdad",
    loc: "Motor City, Dubai",
    date: "Q4 2028",
    type: "Residences & Retail",
    link: "Watch Mirdad Time-lapse",
    img: "/launches/mirdad.webp",
    logo: "/launches/mirdad-logo.png",
  },
];

export default function LatestProjects() {
  return (
    <section className="projects pad">
      <div className="container">
        <div className="proj-head">
          <div>
            <span className="eyebrow">Latest Launches</span>
            <h2 className="serif">
              Our Latest <em>Projects</em>
            </h2>
          </div>
          <p>
            Be the first to explore Bismillah Golden Homes’ newest residential and lifestyle destinations. Designed with
            modern living in mind, our latest launches combine world-class architecture, green spaces, and smart
            amenities.
          </p>
        </div>

        <div className="proj-list">
          {PROJECTS.map((p, i) => (
            <article className={`pcard ${i % 2 ? "is-right" : ""}`} key={p.name}>
              <img className="pcard-img" src={p.img} alt={p.name} loading="lazy" />
              <div className="pcard-shade" />
              <span className="pcard-no serif">{p.no}</span>
              <div className="pcard-panel">
                <img className="pcard-logo" src={p.logo} alt="" />
                <p className="pcard-kicker">{p.kicker}</p>
                <h3 className="pcard-name serif">{p.name}</h3>
                <dl className="pcard-meta">
                  <div><dt>Location</dt><dd>{p.loc}</dd></div>
                  <div><dt>Handover</dt><dd>{p.date}</dd></div>
                  <div><dt>Type</dt><dd>{p.type}</dd></div>
                </dl>
                <div className="pcard-actions">
                  <a href="#" className="pcard-btn">Discover {p.name} <span><ArrowRight size={15} /></span></a>
                  <a href="#" className="pcard-play"><i><Play size={11} /></i> {p.link}</a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
