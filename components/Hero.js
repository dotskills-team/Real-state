"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronDown, ArrowRight } from "./Icons";

const SLIDES = [
  {
    tag: "Takaya · Motor City",
    lines: ["Takaya, Excitement", { i: "at" }, "Every Turn"],
    body:
      "Takaya is more than a place to live. It is a modern take on takiya, the desert havens built with welcome and care, reimagined for today’s Motor City. Inspired by the spirit of the desert and designed around human connection, it brings balance, well-being and belonging into everyday life. Here, families flourish, neighbours connect, and a true sense of community takes shape, all within one of Dubai’s most established destinations and the signature lifestyle of Bismillah Golden Homes.",
    cta: "Explore Takaya",
  },
  {
    tag: "Mirdad · Motor City",
    lines: ["Mirdad, Where", { i: "the" }, "Heart Belongs"],
    body:
      "Mirdad is more than an address or a home. It is where life unfolds, dreams take shape and new possibilities grow, a future-proof, modern lifestyle that is always on the move. Set within the well-established hub of Motor City, it is made for those who seek balance, belonging and a true sense of place, with thoughtfully designed residences, vibrant public spaces and the everyday conveniences of an integrated community where every home tells a story.",
    cta: "Explore Mirdad",
  },
];

export default function Hero() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const t = setTimeout(() => setActive((a) => (a + 1) % SLIDES.length), 7000);
    return () => clearTimeout(t);
  }, [active]);

  return (
    <section className="hero">
      <div className="hero-media">
        <video
          className="hero-video"
          autoPlay
          muted
          playsInline
          poster="/hero-poster.jpg"
          onLoadedMetadata={(e) => { e.currentTarget.currentTime = 5; }}
          onEnded={(e) => { e.currentTarget.currentTime = 5; e.currentTarget.play(); }}
        >
          <source src="/hero.mp4" type="video/mp4" />
        </video>
        <div className="hero-overlay" />
      </div>

      <div className="container hero-inner">
        <div className="hero-copy">
          {SLIDES.map((s, i) => (
            <div key={i} className={`hero-slide ${i === active ? "active" : ""}`} aria-hidden={i !== active}>
              <span className="hero-tag">{s.tag}</span>
              <h1 className="hero-title">
                {s.lines.map((ln, k) =>
                  typeof ln === "string" ? (
                    <span className="hl" key={k}>{ln} </span>
                  ) : (
                    <em className="hl-italic" key={k}>{ln.i} </em>
                  )
                )}
              </h1>
              <p className="hero-body">{s.body}</p>
              <div className="hero-cta">
                <a href="#" className="hero-btn">{s.cta} <ArrowRight size={16} /></a>
              </div>
            </div>
          ))}
        </div>

        <div className="hero-side">
          <div className="hero-count">
            <b>0{active + 1}</b>
            <span>/ 0{SLIDES.length}</span>
          </div>
          <div className="hero-dots">
            {SLIDES.map((_, i) => (
              <button key={i} className={i === active ? "on" : ""} aria-label={`Go to slide ${i + 1}`} onClick={() => setActive(i)}>
                <span />
              </button>
            ))}
          </div>
        </div>
      </div>

      <SearchPanel />
    </section>
  );
}

const OPTIONS = {
  Community: ["Takaya", "Mirdad", "Motor City", "Dubai Production City"],
  "Property Type": ["Apartment", "Villa", "Townhouse"],
  Bedrooms: ["Studio", "1", "2", "3", "4", "5+"],
};

function Dropdown({ label, options }) {
  const [open, setOpen] = useState(false);
  const [val, setVal] = useState("");
  const ref = useRef(null);

  useEffect(() => {
    const close = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false); };
    const esc = (e) => { if (e.key === "Escape") setOpen(false); };
    document.addEventListener("mousedown", close);
    document.addEventListener("keydown", esc);
    return () => { document.removeEventListener("mousedown", close); document.removeEventListener("keydown", esc); };
  }, []);

  return (
    <div className={"sfield" + (open ? " is-open" : "")} ref={ref}>
      <label>{label}</label>
      <button type="button" className="sdrop" aria-haspopup="listbox" aria-expanded={open} onClick={() => setOpen((o) => !o)}>
        <span className={val ? "" : "ph"}>{val || "Any"}</span>
        <ChevronDown size={14} />
      </button>
      {open && (
        <ul className="smenu" role="listbox">
          {["Any", ...options].map((o) => {
            const on = (o === "Any" && !val) || o === val;
            return (
              <li key={o} role="option" aria-selected={on} className={on ? "on" : ""} onClick={() => { setVal(o === "Any" ? "" : o); setOpen(false); }}>
                {o}
                {on && <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="m5 12.5 4.5 4.5L19 7.5" /></svg>}
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

function SearchPanel() {
  const MAX = 4000000;
  const [range, setRange] = useState(MAX);
  const pct = (range / MAX) * 100;
  const fmt = (n) => (n >= 1000000 ? (n / 1000000).toFixed(n % 1000000 ? 1 : 0) + "M" : n / 1000 + "K");

  return (
    <div className="container search-wrap">
      <form className="search-panel" onSubmit={(e) => e.preventDefault()}>
        <div className="sfield sfield-range">
          <label>Price range</label>
          <div className="sprice">
            <span>$0</span>
            <b>${fmt(range)}</b>
          </div>
          <input
            type="range"
            min="0"
            max={MAX}
            step="50000"
            value={range}
            style={{ "--p": pct + "%" }}
            onChange={(e) => setRange(Number(e.target.value))}
            aria-label="Maximum price"
          />
        </div>

        {Object.entries(OPTIONS).map(([label, opts]) => (
          <Dropdown key={label} label={label} options={opts} />
        ))}

        <button className="search-btn" type="submit">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><circle cx="11" cy="11" r="7" /><path d="m21 21-4.3-4.3" /></svg>
          Search
        </button>
      </form>
    </div>
  );
}
