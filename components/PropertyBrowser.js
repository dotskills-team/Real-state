"use client";

import { useMemo, useState } from "react";
import { ArrowRight, Heart } from "./Icons";

const TABS = ["All", "Villa", "Flat", "Tower", "Townhouse", "Commercial"];

const ITEMS = [
  { id: 1, type: "Tower", name: "Laila Residence Tower", area: "Gulshan, Dhaka", price: 640000, beds: 3, size: 210, img: "/dhaka/laila-tower.jpg" },
  { id: 2, type: "Flat", name: "Banani Garden Apartments", area: "Banani, Dhaka", price: 185000, beds: 3, size: 165, img: "/dhaka/banani-2.jpg" },
  { id: 3, type: "Villa", name: "Lakeview Villa", area: "Banani, Dhaka", price: 1450000, beds: 5, size: 520, img: "/dhaka/banani.jpg" },
  { id: 4, type: "Tower", name: "Bilquis Sky Tower", area: "Gulshan, Dhaka", price: 780000, beds: 4, size: 280, img: "/dhaka/gulshan.jpg" },
  { id: 5, type: "Commercial", name: "AWR Business Tower", area: "Gulshan, Dhaka", price: 920000, beds: 0, size: 340, img: "/dhaka/awr-u-tower.jpg" },
  { id: 6, type: "Flat", name: "Motijheel Heights", area: "Motijheel, Dhaka", price: 120000, beds: 2, size: 110, img: "/dhaka/motijheel-skyline.jpg" },
  { id: 7, type: "Townhouse", name: "Park Row Townhouse", area: "Banani, Dhaka", price: 560000, beds: 4, size: 300, img: "/dhaka/banani-2.jpg" },
  { id: 8, type: "Villa", name: "Courtyard Villa", area: "Gulshan, Dhaka", price: 1280000, beds: 5, size: 480, img: "/dhaka/gulshan.jpg" },
  { id: 9, type: "Tower", name: "Avenue Tower", area: "Gulshan Avenue, Dhaka", price: 560000, beds: 3, size: 190, img: "/dhaka/navana-tower.jpg" },
  { id: 10, type: "Flat", name: "Skyline Residence", area: "Motijheel, Dhaka", price: 98000, beds: 2, size: 95, img: "/dhaka/laila-tower.jpg" },
];

const usd = (n) => "$" + n.toLocaleString("en-US");

export default function PropertyBrowser() {
  const [tab, setTab] = useState("All");
  const [sort, setSort] = useState("featured");
  const [saved, setSaved] = useState({});

  const counts = useMemo(() => {
    const c = { All: ITEMS.length };
    ITEMS.forEach((i) => (c[i.type] = (c[i.type] || 0) + 1));
    return c;
  }, []);

  const list = useMemo(() => {
    let l = tab === "All" ? [...ITEMS] : ITEMS.filter((i) => i.type === tab);
    if (sort === "low") l.sort((a, b) => a.price - b.price);
    if (sort === "high") l.sort((a, b) => b.price - a.price);
    return l;
  }, [tab, sort]);

  return (
    <section className="pb container">
      <div className="pb-bar">
        <div className="pb-tabs" role="tablist">
          {TABS.map((t) => (
            <button key={t} role="tab" aria-selected={tab === t} className={tab === t ? "on" : ""} onClick={() => setTab(t)}>
              {t}
              <i>{counts[t] || 0}</i>
            </button>
          ))}
        </div>
        <label className="pb-sort">
          <span>Sort</span>
          <select value={sort} onChange={(e) => setSort(e.target.value)}>
            <option value="featured">Featured</option>
            <option value="low">Price: low to high</option>
            <option value="high">Price: high to low</option>
          </select>
        </label>
      </div>

      <p className="pb-count"><b>{list.length}</b> {list.length === 1 ? "property" : "properties"}{tab !== "All" ? " · " + tab : ""}</p>

      {list.length === 0 ? (
        <div className="pb-empty">No properties in this category yet.</div>
      ) : (
        <div className="pb-grid" key={tab + sort}>
          {list.map((p, i) => (
            <article className="pb-card" key={p.id} style={{ animationDelay: i * 60 + "ms" }}>
              <div className="pb-img">
                <img src={p.img} alt={p.name} loading="lazy" />
                <span className="pb-tag">{p.type}</span>
                <button className={"pb-fav" + (saved[p.id] ? " on" : "")} aria-label="Save" onClick={() => setSaved((s) => ({ ...s, [p.id]: !s[p.id] }))}>
                  <Heart size={16} />
                </button>
              </div>
              <div className="pb-body">
                <h3>{p.name}</h3>
                <p className="pb-area">{p.area}</p>
                <ul>
                  {p.beds > 0 && <li><b>{p.beds}</b><span>Beds</span></li>}
                  <li><b>{p.size}</b><span>sq m</span></li>
                </ul>
                <div className="pb-foot">
                  <strong>{usd(p.price)}</strong>
                  <a href="#contact">Enquire <ArrowRight size={14} /></a>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
