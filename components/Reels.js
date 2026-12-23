"use client";

import { Play } from "./Icons";

import { useRef } from "react";

const REELS = [
  { title: "Mirdad", sub: "Motor City · Q4 2028", src: "/reels/Mirdad_Small_Landing-Page-wt-720.mp4", poster: "/launches/mirdad.webp" },
  { title: "Takaya", sub: "Motor City · Q4 2027", src: "/reels/Takaya_Small_Landing-Page-wt-720.mp4", poster: "/launches/takaya.webp" },
  { title: "Beyond Brilliance", sub: "The Bismillah Golden Homes story", src: "/reels/Beyond-Brilliance-Band-fillm.mp4", poster: "/legacy/ritz.webp" },
  { title: "Life at Bismillah Golden", sub: "Dubai Master Developer", src: "/reels/hero.mp4", poster: "/reels/hero-poster.jpg" },
];

const ALL = [...REELS, ...[...REELS].reverse()];

export default function Reels() {
  const wrapRef = useRef(null);
  const trackRef = useRef(null);

  const onMove = (e) => {
    const wrap = wrapRef.current;
    const track = trackRef.current;
    if (!wrap || !track) return;
    const overflow = track.scrollWidth - wrap.clientWidth;
    if (overflow <= 0) return;
    const r = wrap.getBoundingClientRect();
    const p = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width));
    track.style.transform = `translate3d(${-p * overflow}px,0,0)`;
  };

  const play = (e) => {
    const v = e.currentTarget.querySelector("video");
    if (v) v.play().catch(() => {});
  };
  const stop = (e) => {
    const v = e.currentTarget.querySelector("video");
    if (v) {
      v.pause();
      v.currentTime = 0;
    }
  };

  return (
    <section className="reels pad">
      <div className="container reels-wide">
        <div className="proj-head">
          <div>
            <span className="eyebrow">Watch &amp; Explore</span>
            <h2 className="serif">
              Life in <em>Motion</em>
            </h2>
          </div>
          <p>
            Hover over a reel to bring it to life. Move your mouse across the row to glide through our latest stories.
          </p>
        </div>
      </div>

      <div className="reels-viewport" ref={wrapRef} onMouseMove={onMove}>
        <div className="reels-track" ref={trackRef}>
          {ALL.map((r, i) => (
            <article className="reel" key={r.title + i} onMouseEnter={play} onMouseLeave={stop}>
              <video src={r.src} poster={r.poster} muted loop playsInline preload="none" />
              <div className="reel-shade" />
              <span className="reel-play"><Play size={20} /></span>
              <div className="reel-info">
                <h3 className="serif">{r.title}</h3>
                <p>{r.sub}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
