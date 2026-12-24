"use client";
import { useEffect, useState } from "react";
import { getSiteLang, setSiteLang } from "../lib/lang";

export default function LangToggle({ className = "" }) {
  const [lang, setLang] = useState("en");
  useEffect(() => {
    setLang(getSiteLang());
    const f = (e) => setLang(e.detail);
    window.addEventListener("bgh-lang", f);
    return () => window.removeEventListener("bgh-lang", f);
  }, []);
  const set = (l) => { setLang(l); setSiteLang(l); };
  return (
    <div className={"lt " + className} data-lang={lang} role="group" aria-label="Language">
      <i className="lt-thumb" />
      <button type="button" className={lang === "en" ? "on" : ""} onClick={() => set("en")} aria-pressed={lang === "en"}>EN</button>
      <button type="button" className={lang === "bn" ? "on" : ""} onClick={() => set("bn")} aria-pressed={lang === "bn"}>বাং</button>
    </div>
  );
}
