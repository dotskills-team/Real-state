import Header from "./Header";
import Footer from "./Footer";
import Link from "next/link";
import { ArrowRight } from "./Icons";

export function PageShell({ title, eyebrow, intro, image, children }) {
  return (
    <>
      <Header solid />
      <main>
        <section className="ihero">
          <img src={image} alt="" />
          <div className="ihero-shade" />
          <div className="container ihero-in">
            <span className="ihero-eyebrow">{eyebrow}</span>
            <h1>{title}</h1>
            <p>{intro}</p>
          </div>
        </section>
        {children}
      </main>
      <Footer />
    </>
  );
}

export function Split({ title, text, image, flip, children }) {
  return (
    <section className={`isplit ${flip ? "flip" : ""}`}>
      <div className="isplit-img"><img src={image} alt="" loading="lazy" /></div>
      <div className="isplit-copy">
        <h2>{title}</h2>
        <p>{text}</p>
        {children}
      </div>
    </section>
  );
}

export function Cards({ items }) {
  return (
    <section className="container icards">
      {items.map((c) => (
        <article className="icard" key={c.title}>
          {c.image && <img src={c.image} alt="" loading="lazy" />}
          <div className="icard-body">
            {c.meta && <span className="icard-meta">{c.meta}</span>}
            <h3>{c.title}</h3>
            <p>{c.text}</p>
            {c.href && <Link href={c.href} className="icard-link">Learn more <ArrowRight size={14} /></Link>}
          </div>
        </article>
      ))}
    </section>
  );
}

export function Facts({ items }) {
  return (
    <section className="container ifacts">
      {items.map((f) => (
        <div key={f.label}><b>{f.value}</b><span>{f.label}</span></div>
      ))}
    </section>
  );
}
