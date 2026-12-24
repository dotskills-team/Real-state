"use client";
import { useEffect, useState } from "react";
import Header from "./Header";
import Footer from "./Footer";
import { getSiteLang, setSiteLang } from "../lib/lang";

const C = {
  en: { eyebrow: "Upcoming", title: "Import Business", badge: "Coming soon",
    intro: "Bismillah Golden Homes is expanding into importing premium building materials — tiles, sanitary ware, lifts, marble and more — directly from trusted manufacturers." },
  bn: { eyebrow: "আসছে শীঘ্রই", title: "ইমপোর্ট বিজনেস", badge: "শীঘ্রই আসছে",
    intro: "বিসমিল্লাহ গোল্ডেন হোমস এবার বিশ্বস্ত প্রস্তুতকারকদের কাছ থেকে সরাসরি প্রিমিয়াম বিল্ডিং ম্যাটেরিয়াল — টাইলস, স্যানিটারি ওয়্যার, লিফট, মার্বেল ও আরও অনেক কিছু — আমদানি ব্যবসায় যুক্ত হচ্ছে।" },
};

export default function ImportSoon() {
  const [lang, setLang] = useState("en");
  useEffect(() => { setLang(getSiteLang()); const f = (e) => setLang(e.detail); window.addEventListener("bgh-lang", f); return () => window.removeEventListener("bgh-lang", f); }, []);
  const t = C[lang];
  return (
    <>
      <Header solid />
      <main>
        <section className="ihero">
          <img src="/dhaka/motijheel-skyline.jpg" alt="" />
          <div className="ihero-shade" />
          <div className="container ihero-in">
            <span className="ihero-eyebrow">{t.eyebrow}</span>
            <h1>{t.title}</h1>
            <p>{t.intro}</p>
          </div>
        </section>
        <section className="container imp-wrap imp-only"><span className="imp-badge">{t.badge}</span></section>
      </main>
      <Footer />
    </>
  );
}
