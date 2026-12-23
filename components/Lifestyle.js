import { Reveal } from "./Motion";
import { ArrowRight } from "./Icons";

const TILES = [
  { cls: "t-a", title: "Green neighbourhoods", text: "Tree-lined streets, parks and landscaped courtyards at your doorstep.", img: "/legacy/image-189.webp" },
  { cls: "t-b", title: "Resort-style pools", text: "Relax in shared leisure spaces designed for every generation.", img: "/legacy/Rectangle-6237.webp" },
  { cls: "t-c", title: "Smart homes", text: "Connected living, ready for Dubai’s smart future.", img: "/launches/mirdad.webp" },
  { cls: "t-d", title: "Everyday convenience", text: "Retail, dining and schools within minutes.", img: "/launches/takaya.webp" },
];

const STATS = [
  ["24/7", "Security & concierge"],
  ["15+", "Minutes to Downtown"],
  ["100%", "Family-friendly"],
];

export default function Lifestyle() {
  return (
    <section className="life pad">
      <div className="container life-wrap">
        <div className="life-head">
          <Reveal>
            <span className="eyebrow">Live Beyond Home</span>
            <h2>Life, designed <em>around you.</em></h2>
          </Reveal>
          <Reveal delay={120}>
            <p>
              Every Bismillah Golden Homes community is shaped around the way people actually live, with space to grow, places
              to gather and everything you need close by.
            </p>
            <a href="/communities" className="life-link">Explore communities <ArrowRight size={16} /></a>
          </Reveal>
        </div>

        <div className="life-grid">
          {TILES.map((t, i) => (
            <Reveal key={t.title} delay={i * 90} className={`life-tile ${t.cls}`}>
              <img src={t.img} alt="" loading="lazy" />
              <div className="life-shade" />
              <div className="life-info">
                <h3>{t.title}</h3>
                <p>{t.text}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="life-stats">
          {STATS.map(([n, l]) => (
            <div key={l}><b>{n}</b><span>{l}</span></div>
          ))}
        </div>
      </div>
    </section>
  );
}
