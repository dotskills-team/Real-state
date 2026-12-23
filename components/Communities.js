import { ArrowRight } from "./Icons";
const COMMUNITIES = [
  {
    kicker: "Built for motion, energy, and ambition",
    name: "Motor City",
    text:
      "Bismillah Golden Homes is the master developer of Motor City, one of Dubai’s most established and distinctive communities. Built around an automobile and motorsport theme, it brings together residential, commercial, sports and leisure elements within one integrated destination.",
    tone: "c1",
  },
  {
    kicker: "Built for motion, energy, and ambition",
    name: "Green Community",
    text:
      "Green Community, developed by Bismillah Golden Homes, is a residential and commercial development located in Motor City, and one of the largest integrated communities in Dubai. It offers a tranquil environment with a focus on sustainability, greenery, and community living.",
    tone: "c2",
  },
  {
    kicker: "Life, leisure, and lifestyle in perfect rhythm",
    name: "Uptown Mirdif",
    text:
      "Uptown Mirdif is a fully integrated, heritage-inspired community combining residential and commercial properties in a distinctive village-style setting. The development features stylish townhouses, apartments and a vibrant retail centre.",
    tone: "c3",
  },
];

export default function Communities() {
  return (
    <section className="communities pad">
      <div className="container">
        <div className="section-head">
          <h2 className="serif">Our Communities</h2>
          <h3>
            Experience the communities that are shaping Dubai’s most coveted
            lifestyles, where exceptional design, modern convenience, and vibrant
            surroundings come together.
          </h3>
          <a href="#" className="btn btn-ghost" style={{ marginTop: 22 }}>
            Explore Communities
          </a>
        </div>

        <div className="comm-grid">
          {COMMUNITIES.map((c) => (
            <article className={`comm-card ${c.tone}`} key={c.name}>
              <div className="comm-overlay" />
              <div className="comm-content">
                <p className="comm-kicker">{c.kicker}</p>
                <h3 className="comm-name serif">{c.name}</h3>
                <p className="comm-text">{c.text}</p>
                <a href="#" className="comm-link">
                  See more <span><ArrowRight size={15} /></span>
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
