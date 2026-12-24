"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { DICT, ATTRS } from "../lib/dict-bn";
import { DASH } from "../lib/dict-dash";
import { BN } from "./dash/i18n";

const textRec = new WeakMap();
const attrRec = new WeakMap();
const norm = (s) => s.replace(/\s+/g, " ").trim();
const LOOKUP = {};
for (const k in DASH) LOOKUP[norm(k)] = DASH[k];
for (const k in BN) LOOKUP[norm(k)] = BN[k];
for (const k in DICT) LOOKUP[norm(k)] = DICT[k];

const BD = "০১২৩৪৫৬৭৮৯";
const bd = (s) => s.replace(/\d/g, (d) => BD[d]);
const PATTERNS = [
  [/^(\d+) records$/, (m) => bd(m[1]) + "টি রেকর্ড"],
  [/^(\d+) people$/, (m) => bd(m[1]) + " জন"],
  [/^([\d.]+)% vs last year$/, (m) => "গত বছর থেকে " + bd(m[1]) + "%"],
  [/^(\d+) new$/, (m) => bd(m[1]) + " জন নতুন"],
  [/^(.+) · unit map$/, (m) => (LOOKUP[norm(m[1])] || m[1]) + " · ইউনিট ম্যাপ"],
  [/^(Feb|Jan|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) (\d{4})$/, (m) => (LOOKUP[m[1]] || m[1]) + " " + bd(m[2])],
];
const lookup = (key) => {
  if (key in LOOKUP) return LOOKUP[key];
  for (const [re, fn] of PATTERNS) { const x = key.match(re); if (x) return fn(x); }
  return null;
};
function doText(node, bn) {
  const rec = textRec.get(node);
  if (!bn) { if (rec && node.nodeValue === rec.tr) node.nodeValue = rec.orig; textRec.delete(node); return; }
  if (rec && node.nodeValue === rec.tr) return;
  const v = node.nodeValue; const key = norm(v);
  const hit = key ? lookup(key) : null;
  if (hit === null) return;
  const lead = v.match(/^\s*/)[0], trail = v.match(/\s*$/)[0];
  const tr = lead + hit + trail;
  textRec.set(node, { orig: v, tr });
  node.nodeValue = tr;
}
function doAttrs(el, bn) {
  for (const a of ATTRS) {
    const cur = el.getAttribute(a); if (cur == null) continue;
    let rec = attrRec.get(el); if (!rec) { rec = {}; attrRec.set(el, rec); }
    const r = rec[a];
    if (!bn) { if (r && cur === r.tr) el.setAttribute(a, r.orig); delete rec[a]; continue; }
    if (r && cur === r.tr) continue;
    const key = norm(cur); if (!(key in LOOKUP)) continue;
    rec[a] = { orig: cur, tr: LOOKUP[key] }; el.setAttribute(a, LOOKUP[key]);
  }
}
function run(root, bn) {
  const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT);
  let n = w.currentNode;
  while (n) {
    if (n.nodeType === 3) { const p = n.parentNode && n.parentNode.nodeName; if (p !== "SCRIPT" && p !== "STYLE") doText(n, bn); }
    else if (n.nodeType === 1) doAttrs(n, bn);
    n = w.nextNode();
  }
}

export default function LangManager() {
  const path = usePathname();
  useEffect(() => {
    if (path.startsWith("/login")) return;
    let bn = false, mo;
    const apply = () => {
      bn = (localStorage.getItem("bgh_lang") || "en") === "bn";
      document.documentElement.lang = bn ? "bn" : "en";
      if (mo) mo.disconnect();
      run(document.body, bn);
      if (bn) { mo = new MutationObserver((ms) => { for (const m of ms) { if (m.type === "characterData") doText(m.target, true); else if (m.type === "attributes") doAttrs(m.target, true); else m.addedNodes.forEach((x) => { if (x.nodeType === 3) doText(x, true); else if (x.nodeType === 1) run(x, true); }); } }); mo.observe(document.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ATTRS }); }
    };
    apply();
    const t = setTimeout(apply, 250);
    window.addEventListener("bgh-lang", apply);
    return () => { clearTimeout(t); window.removeEventListener("bgh-lang", apply); if (mo) mo.disconnect(); };
  }, [path]);
  return null;
}
