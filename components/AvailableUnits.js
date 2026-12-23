import { ArrowRight, Heart } from "./Icons";
const UNITS = [
  {
    price: "811,818",
    project: "Takaya,",
    area: "Motor City",
    city: "Dubai",
    ref: "TAKAYA 301 | Apartment",
    beds: "3",
    size: "140.94",
    floor: "Floor 3",
    img: "/launches/takaya.webp", pos: "50% 60%", tag: "Apartment",
  },
  {
    price: "2,936,094",
    project: "Takaya,",
    area: "Motor City",
    city: "Dubai",
    ref: "KAIA 4 | Villa",
    beds: "5",
    size: "825.85",
    floor: null,
    img: "/legacy/alloze-1.webp", pos: "50% 50%", tag: "Villa",
  },
  {
    price: "393,316",
    project: "Mirdad,",
    area: "Motor City",
    city: "Dubai",
    ref: "M2 1002 | Apartment",
    beds: "1",
    size: "67.16",
    floor: "Floor 10",
    img: "/launches/mirdad.webp", pos: "50% 30%", tag: "Apartment",
  },
  {
    price: "465,782",
    project: "Mirdad,",
    area: "Motor City",
    city: "Dubai",
    ref: "M2 209 | Apartment",
    beds: "1",
    size: "90.02",
    floor: "Floor 2",
    img: "/launches/mirdad.webp", pos: "88% 40%", tag: "Apartment",
  },
];

export default function AvailableUnits() {
  return (
    <section className="units pad">
      <div className="container units-wide">
        <div className="units-head">
          <div>
            <span className="eyebrow">Handpicked For You</span>
            <h2 className="serif">Our Available <em>Units</em></h2>
          </div>
          <div className="units-head-r">
            <p>
              Browse our handpicked selection of properties, complete with the key details to help you make an
              informed decision.
            </p>
            <a href="#" className="pcard-btn units-all">See All Properties <span><ArrowRight size={15} /></span></a>
          </div>
        </div>

        <div className="units-grid">
          {UNITS.map((u, i) => (
            <article className="unit-card" key={i}>
              <div className="unit-media">
                <img src={u.img} alt={u.ref} loading="lazy" style={{ objectPosition: u.pos }} />
                <span className="unit-tag">{u.tag}</span>
                <button className="fav" aria-label="Save to favourites"><Heart size={16} /></button>
                <div className="unit-badges">
                  <span>3D Interior</span>
                  <span>Floor Plan</span>
                </div>
              </div>

              <div className="unit-body">
                <div className="unit-loc">
                  <strong className="serif">{u.project} {u.area}</strong>
                  <span className="unit-city">{u.city}</span>
                </div>
                <div className="unit-ref">{u.ref}</div>
                <div className="unit-price">
                  <span className="aed">$</span> {u.price}
                </div>

                <ul className="unit-specs">
                  <li><span className="spec-n">{u.beds}</span><span className="spec-l">Bed{u.beds === "1" ? "" : "s"}</span></li>
                  <li><span className="spec-n">{u.size}</span><span className="spec-l">sq m</span></li>
                  <li><span className="spec-n">{u.floor ? u.floor.replace("Floor ", "") : "—"}</span><span className="spec-l">Floor</span></li>
                </ul>

                <div className="unit-actions">
                  <a href="#" className="u-act">Callback</a>
                  <a href="#" className="u-act">Call</a>
                  <a href="#" className="u-act">WhatsApp</a>
                  <a href="#" className="u-book">Book Now</a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
