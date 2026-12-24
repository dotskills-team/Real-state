"use client";
import { useEffect, useRef, useState } from "react";
import { getSiteLang } from "../lib/lang";

const TXT = {
  en: {
    quick: ["Available flats", "Price range", "Book a site visit", "Contact office"],
    hi: "Hi! I'm the Bismillah Golden Homes assistant. Ask me about flats, prices or site visits.",
    ph: "Type your question…", send: "Send", title: "AI Assistant", sub: "Online · replies instantly", tip: "AI Assistant · Ask me anything",
    greet: "Assalamu alaikum! How can I help you today?",
    fallback: "Thanks for your question! This is a demo assistant — for details please call 01727-644926 and our team will help you.",
    ans: [
      ["flat", "We currently have ready flats and under-construction units in Uttara (Sector 7 & 11), Banani and Purbachal plots. Open the Properties page to filter by Villa, Flat, Tower or Plot."],
      ["price", "Flats start from about $60K and go up to $280K+ for penthouses. Plots in Purbachal start around $60K. Installment plans are available."],
      ["visit", "Happy to arrange one! Share your name and preferred day, or call us on 01727-644926 and our sales team will confirm a time."],
      ["contact", "Bismillah Golden Homes Limited · House 10, 3rd Floor, Road 28, Sector 7, Uttara, Dhaka. Phone/WhatsApp: 01727-644926."],
    ],
  },
  bn: {
    quick: ["উপলব্ধ ফ্ল্যাট", "দামের সীমা", "সাইট ভিজিট বুক করুন", "অফিসে যোগাযোগ"],
    hi: "হ্যালো! আমি বিসমিল্লাহ গোল্ডেন হোমসের সহকারী। ফ্ল্যাট, দাম বা সাইট ভিজিট নিয়ে জিজ্ঞাসা করুন।",
    ph: "আপনার প্রশ্ন লিখুন…", send: "পাঠান", title: "এআই অ্যাসিস্ট্যান্ট", sub: "অনলাইন · সাথে সাথে উত্তর", tip: "এআই অ্যাসিস্ট্যান্ট · যেকোনো প্রশ্ন করুন",
    greet: "আসসালামু আলাইকুম! আজ আপনাকে কীভাবে সাহায্য করতে পারি?",
    fallback: "প্রশ্নের জন্য ধন্যবাদ! এটি একটি ডেমো সহকারী — বিস্তারিত জানতে 01727-644926 নম্বরে কল করুন।",
    ans: [
      ["ফ্ল্যাট", "উত্তরা (সেক্টর ৭ ও ১১), বনানীতে রেডি ও নির্মাণাধীন ফ্ল্যাট এবং পূর্বাচলে প্লট আছে। ভিলা, ফ্ল্যাট, টাওয়ার বা প্লট অনুযায়ী ফিল্টার করতে প্রপার্টি পেজ দেখুন।"],
      ["দাম", "ফ্ল্যাট প্রায় $৬০ হাজার থেকে শুরু, পেন্টহাউস $২.৮ লাখ+। পূর্বাচলে প্লট প্রায় $৬০ হাজার থেকে। কিস্তির সুবিধা আছে।"],
      ["ভিজিট", "অবশ্যই ব্যবস্থা করব! আপনার নাম ও পছন্দের দিন জানান, অথবা 01727-644926 নম্বরে কল করুন — আমাদের সেলস টিম সময় নিশ্চিত করবে।"],
      ["যোগাযোগ", "বিসমিল্লাহ গোল্ডেন হোমস লিমিটেড · বাড়ি ১০, ৩য় তলা, রোড ২৮, সেক্টর ৭, উত্তরা, ঢাকা। ফোন/হোয়াটসঅ্যাপ: 01727-644926।"],
    ],
  },
};
const KEYS = [["flat", "ফ্ল্যাট"], ["price", "দাম"], ["visit", "ভিজিট"], ["contact", "যোগাযোগ", "office"]];
const reply = (lang, q) => {
  const k = q.toLowerCase(); const T = TXT[lang];
  const i = KEYS.findIndex((ks) => ks.some((x) => k.includes(x)));
  if (i >= 0) return T.ans[i][1];
  if (/\b(hi|hello|salam)\b|হ্যালো|সালাম/.test(k)) return T.greet;
  return T.fallback;
};

export default function AiAssistant() {
  const [open, setOpen] = useState(false);
  const [lang, setLang] = useState("en");
  const [msgs, setMsgs] = useState([{ me: false, k: "hi" }]);
  const [v, setV] = useState("");
  const end = useRef(null);
  const T = TXT[lang];
  useEffect(() => { setLang(getSiteLang()); const f = (e) => setLang(e.detail); window.addEventListener("bgh-lang", f); return () => window.removeEventListener("bgh-lang", f); }, []);
  useEffect(() => { end.current?.scrollIntoView({ behavior: "smooth" }); }, [msgs, open]);
  const send = (t) => {
    if (!t.trim()) return;
    setMsgs((m) => [...m, { me: true, t }]);
    setV("");
    setTimeout(() => setMsgs((m) => [...m, { me: false, q: t }]), 600);
  };
  return (
    <div className="ai-wrap">
      {open && (
        <div className="ai-panel">
          <div className="ai-head"><span className="ai-ico sm"><svg viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M4 14v-2a8 8 0 0 1 16 0v2"/><rect x="3" y="13" width="4" height="6" rx="1.5" fill="#fff"/><rect x="17" y="13" width="4" height="6" rx="1.5" fill="#fff"/><path d="M19 19c0 2-2 3-5 3h-2"/></svg></span><div><b>{T.title}</b><span>{T.sub}</span></div><button onClick={() => setOpen(false)} aria-label="Close">×</button></div>
          <div className="ai-body">
            {msgs.map((m, i) => <p key={i} className={m.me ? "me" : ""}>{m.me ? m.t : m.k === "hi" ? T.hi : reply(lang, m.q)}</p>)}
            <div className="ai-quick">{T.quick.map((q) => <button key={q} onClick={() => send(q)}>{q}</button>)}</div>
            <div ref={end} />
          </div>
          <form className="ai-in" onSubmit={(e) => { e.preventDefault(); send(v); }}>
            <input value={v} onChange={(e) => setV(e.target.value)} placeholder={T.ph} />
            <button type="submit">{T.send}</button>
          </form>
        </div>
      )}
      <button className="ai-fab" onClick={() => setOpen((o) => !o)} aria-label="AI Assistant"><span className="ai-tip"><b>Bismillah Golden Homes</b><small>{T.tip.split(" · ")[0]} · {T.tip.split(" · ")[1]}</small></span><span className="ai-ico"><svg viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M4 14v-2a8 8 0 0 1 16 0v2"/><rect x="3" y="13" width="4" height="6" rx="1.5" fill="#fff"/><rect x="17" y="13" width="4" height="6" rx="1.5" fill="#fff"/><path d="M19 19c0 2-2 3-5 3h-2"/></svg></span></button>
    </div>
  );
}
