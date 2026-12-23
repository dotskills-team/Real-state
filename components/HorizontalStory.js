"use client";

import { useEffect, useRef } from "react";

const STATS = [
  { big: "Over 4 Decades", sub: "of Experience" },
  { big: "2030", sub: "Vision, leading Dubai into the smart future" },
  { big: "7", sub: "Companies, from interior solutions to facilities management" },
  { big: "$200.7m", sub: "Total revenue 2025" },
  { big: "$1.31bn", sub: "Total assets (Dec 2025)" },
];

const PANELS = 5;

export default function HorizontalStory() {
  const wrapRef = useRef(null);
  const trackRef = useRef(null);
  const barRef = useRef(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const track = trackRef.current;
    const bar = barRef.current;
    let raf = 0;

    const update = () => {
      raf = 0;
      if (window.innerWidth <= 900) {
        wrap.style.height = "";
        return;
      }
      wrap.style.height = `${PANELS * 100}vh`;
      const total = wrap.offsetHeight - window.innerHeight;
      const rect = wrap.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, -rect.top / total));
      track.style.transform = `translate3d(${-p * (PANELS - 1) * 100}vw,0,0)`;
      bar.style.transform = `scaleX(${p})`;
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section className="hstory" ref={wrapRef} id="our-story" style={{ height: `${PANELS * 100}vh` }}>
      <div className="hstory-sticky">
        <div className="hstory-track" ref={trackRef}>
          {/* 0 — Welcome / stats */}
          <div className="hpanel hp-intro">
            <span className="hp-eyebrow">Welcome to Bismillah Golden Homes</span>
            <h2 className="serif">
              From <em>communities</em> and <em>neighborhoods</em> to landmarks, our work is about shaping moments,
              memories and lasting connections.
            </h2>
            <div className="hp-stats">
              {STATS.map((s) => (
                <div className="hp-stat" key={s.big}>
                  <div className="hp-stat-big">{s.big}</div>
                  <p>{s.sub}</p>
                </div>
              ))}
            </div>
          </div>

          {/* 1 — 1992 Al Loze Villas */}
          <div className="hpanel hp-gallery">
            <div>
              <span className="hp-eyebrow">The foundational milestone</span>
              <h2 className="serif">AL Loze Villas</h2>
            </div>
            <div className="hp-row">
              <img className="narrow" src="/legacy/alloze-2.webp" alt="" style={{ objectPosition: "left" }} />
              <img className="wide" src="/legacy/alloze-1.webp" alt="Al Loze Villas" />
              <img src="/legacy/alloze-2.webp" alt="Al Loze Villas pool" />
            </div>
            <div className="hp-rule"><i /></div>
            <div className="hp-timeline">
              <div className="hp-year">1992</div>
              <p className="hp-text">
                The foundational milestone that marked the beginning of our journey in luxury residential and
                commercial developments. Al Loze Villas, launched in 1992, stands as Bismillah Golden Homes’ very first
                project and the cornerstone of our enduring legacy.
              </p>
            </div>
          </div>

          {/* 2 — 2002 UP Tower */}
          <div className="hpanel hp-split">
            <div className="hp-img">
              <img src="/legacy/up-tower.webp" alt="UP Tower" style={{ objectPosition: "center top" }} />
            </div>
            <div className="hp-copy hp-copy-center">
              <h2 className="serif">UP Tower<br />S. Zayed Road</h2>
              <svg className="hp-star" viewBox="0 0 28 120" aria-hidden="true">
                <line x1="14" y1="0" x2="14" y2="120" stroke="#222" strokeWidth="1" />
                <path d="M14 48 L17 57 L26 60 L17 63 L14 72 L11 63 L2 60 L11 57Z" fill="#111" />
              </svg>
              <div className="hp-year">2002</div>
              <p className="hp-text">
                Our story began with an epic and ambitious vision. From the beginning, we were devoted to becoming a
                pioneer in the property development sector. Over the years, we have grown to become one of the most
                trusted names in residential and commercial developments in the UAE.
              </p>
            </div>
          </div>

          {/* 3 — 2009 Ritz Carlton */}
          <div className="hpanel hp-gallery">
            <div>
              <span className="hp-eyebrow">2009</span>
              <h2 className="serif">The Ritz Carlton</h2>
            </div>
            <div className="hp-row" style={{ maxWidth: 1000 }}>
              <img src="/legacy/ritz.webp" alt="The Ritz Carlton" style={{ objectPosition: "left center" }} />
              <img src="/legacy/ritz.webp" alt="The Ritz Carlton tower" style={{ objectPosition: "center top" }} />
            </div>
            <p className="hp-text" style={{ maxWidth: 720 }}>
              Bismillah Golden Homes brought to life a landmark that redefined luxury living in Dubai. This iconic
              development embodies timeless elegance, world-class hospitality, and the enduring vision that has
              shaped our legacy.
            </p>
          </div>

          {/* 4 — 2017 OIA Residence */}
          <div className="hpanel hp-split">
            <div className="hp-copy hp-copy-left" style={{ flex: "0 0 33%" }}>
              <div>
                <h2 className="serif">OIA Residence</h2>
                <h3 className="serif">At Dubai Motor City</h3>
              </div>
              <div>
                <div className="hp-year" style={{ marginBottom: 24 }}>2017</div>
                <p className="hp-text">
                  Our story began with an epic and ambitious vision. From the beginning, we were devoted to becoming a
                  pioneer in the property development sector.
                </p>
              </div>
            </div>
            <div className="hp-img" style={{ flex: 1, position: "relative" }}>
              <img src="/legacy/oia.webp" alt="OIA Residence" />
              <img className="hp-logo" src="/legacy/oia-logo.webp" alt="OIA Residence logo" style={{ position: "absolute", height: "auto", width: 150 }} />
            </div>
          </div>
        </div>
        <div className="hstory-progress"><span ref={barRef} /></div>
      </div>
    </section>
  );
}
