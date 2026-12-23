"use client";
import { useEffect, useRef, useState } from "react";

const QUICK = ["Available flats", "Price range", "Book a site visit", "Contact office"];
const ANSWERS = {
  "available flats": "We currently have ready flats and under-construction units in Uttara (Sector 7 & 11), Banani and Purbachal plots. Open the Properties page to filter by Villa, Flat, Tower or Plot.",
  "price range": "Flats start from about $60K and go up to $280K+ for penthouses. Plots in Purbachal start around $60K. Installment plans are available.",
  "book a site visit": "Happy to arrange one! Share your name and preferred day, or call us on 01727-644926 and our sales team will confirm a time.",
  "contact office": "Bismillah Golden Homes Limited · House 10, 3rd Floor, Road 28, Sector 7, Uttara, Dhaka. Phone/WhatsApp: 01727-644926.",
};
const reply = (t) => {
  const k = t.toLowerCase();
  const hit = Object.keys(ANSWERS).find((a) => k.includes(a.split(" ")[0]) || k.includes(a));
  if (hit) return ANSWERS[hit];
  if (/hi|hello|salam/.test(k)) return "Assalamu alaikum! How can I help you today?";
  return "Thanks for your question! This is a demo assistant — for details please call 01727-644926 and our team will help you.";
};

export default function AiAssistant() {
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState([{ me: false, t: "Hi! I'm the Bismillah Golden Homes assistant. Ask me about flats, prices or site visits." }]);
  const [v, setV] = useState("");
  const end = useRef(null);
  useEffect(() => { end.current?.scrollIntoView({ behavior: "smooth" }); }, [msgs, open]);
  const send = (t) => {
    if (!t.trim()) return;
    setMsgs((m) => [...m, { me: true, t }]);
    setV("");
    setTimeout(() => setMsgs((m) => [...m, { me: false, t: reply(t) }]), 600);
  };
  return (
    <div className="ai-wrap">
      {open && (
        <div className="ai-panel">
          <div className="ai-head"><span className="ai-ico sm"><svg viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M4 14v-2a8 8 0 0 1 16 0v2"/><rect x="3" y="13" width="4" height="6" rx="1.5" fill="#fff"/><rect x="17" y="13" width="4" height="6" rx="1.5" fill="#fff"/><path d="M19 19c0 2-2 3-5 3h-2"/></svg></span><div><b>AI Assistant</b><span>Online · replies instantly</span></div><button onClick={() => setOpen(false)} aria-label="Close">×</button></div>
          <div className="ai-body">
            {msgs.map((m, i) => <p key={i} className={m.me ? "me" : ""}>{m.t}</p>)}
            <div className="ai-quick">{QUICK.map((q) => <button key={q} onClick={() => send(q)}>{q}</button>)}</div>
            <div ref={end} />
          </div>
          <form className="ai-in" onSubmit={(e) => { e.preventDefault(); send(v); }}>
            <input value={v} onChange={(e) => setV(e.target.value)} placeholder="Type your question…" />
            <button type="submit">Send</button>
          </form>
        </div>
      )}
      <button className="ai-fab" onClick={() => setOpen((o) => !o)} aria-label="AI Assistant"><span className="ai-tip"><b>Bismillah Golden Homes</b><small>AI Assistant · Ask me anything</small></span><span className="ai-ico"><svg viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M4 14v-2a8 8 0 0 1 16 0v2"/><rect x="3" y="13" width="4" height="6" rx="1.5" fill="#fff"/><rect x="17" y="13" width="4" height="6" rx="1.5" fill="#fff"/><path d="M19 19c0 2-2 3-5 3h-2"/></svg></span></button>
    </div>
  );
}
