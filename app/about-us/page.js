import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Reveal, Counter } from "@/components/Motion";
import { ArrowRight } from "@/components/Icons";

export const metadata = { title: "About Us | Bismillah Golden Homes" };

const VALUES = [
  ["Vision", "Leading Dubai into the smart future by 2030, with communities that are connected, sustainable and built for people."],
  ["Mission", "To create landmarks and neighbourhoods that shape moments, memories and lasting connections."],
  ["Integrity", "Transparent dealings with customers, partners and shareholders in everything we build."],
  ["Excellence", "Quality in design, delivery and after-sales care, from the first sketch to the final handover."],
];

const MILESTONES = [
  ["1992", "Al Loze Villas", "Our very first project and the cornerstone of our legacy.", "/dhaka/laila-tower.jpg"],
  ["2002", "UP Tower", "A landmark on Dubai’s most famous avenue, Sheikh Zayed Road.", "/dhaka/awr-u-tower.jpg"],
  ["2009", "The Ritz Carlton", "A landmark that redefined luxury living in Dubai.", "/dhaka/navana-tower.jpg"],
  ["2017", "OIA Residence", "Modern, connected living at Dubai Motor City.", "/dhaka/gulshan.jpg"],
  ["2027", "Takaya", "The next chapter of Motor City, now launching.", "/dhaka/banani-2.jpg"],
];

const TEAM = ["Chairman", "Chief Executive Officer", "Chief Financial Officer", "Chief Operating Officer"];

export default function Page() {
  return (
    <>
      <Header solid />
      <main className="ab">
        {/* HERO */}
        <section className="ab-hero">
          <img src="/dhaka/motijheel-skyline.jpg" alt="" />
          <div className="ab-hero-shade" />
          <div className="container ab-hero-in">
            <span className="ab-pill">About Bismillah Golden Homes</span>
            <h1>
              Shaping Dubai<br />
              <span>since 1992.</span>
            </h1>
            <div className="ab-hero-foot">
              <p>From communities and neighbourhoods to landmarks, our work is about shaping moments, memories and lasting connections.</p>
              <a href="#story" className="ab-scroll">Scroll <i /></a>
            </div>
          </div>
        </section>

        {/* STORY */}
        <section className="container ab-story" id="story">
          <Reveal className="ab-story-l">
            <span className="ab-kicker">Our company</span>
            <h2>A Dubai master developer, built on four decades of trust.</h2>
          </Reveal>
          <Reveal className="ab-story-r" delay={120}>
            <p>
              Our journey began in 1992 with Al Loze Villas and grew through UP Tower, The Ritz Carlton and OIA Residence
              into one of the most trusted names in residential and commercial development in the UAE.
            </p>
            <p>Today our group of seven companies spans development, interior solutions and facilities management.</p>
            <Link href="/latest-launches" className="ab-link">Explore our launches <ArrowRight size={16} /></Link>
          </Reveal>
        </section>

        <section className="container ab-collage">
          <Reveal className="c1"><img src="/dhaka/laila-tower.jpg" alt="" /></Reveal>
          <Reveal className="c2" delay={120}><img src="/dhaka/awr-u-tower.jpg" alt="" /></Reveal>
          <Reveal className="c3" delay={240}><img src="/dhaka/navana-tower.jpg" alt="" /></Reveal>
        </section>

        {/* NUMBERS */}
        <section className="container ab-nums">
          {[
            [<Counter key="a" to={4} prefix="Over " />, "Decades of experience"],
            [<Counter key="b" to={2030} />, "Vision, leading Dubai into the smart future"],
            [<Counter key="c" to={7} />, "Companies, from interiors to facilities management"],
            [<Counter key="d" to={1.31} decimals={2} prefix="$" suffix="bn" />, "Total assets (Dec 2025)"],
          ].map(([n, l], i) => (
            <Reveal key={i} delay={i * 100} className="ab-num"><b>{n}</b><span>{l}</span></Reveal>
          ))}
        </section>

        {/* CHAIRMAN */}
        <section className="ab-chair">
          <img src="/dhaka/banani.jpg" alt="" />
          <div className="ab-chair-shade" />
          <div className="container">
            <Reveal className="ab-chair-card">
              <span className="ab-mark">“</span>
              <blockquote>
                We build more than buildings. We build places where families grow, neighbours connect and communities
                endure — creating lasting value for our customers, partners and shareholders.
              </blockquote>
              <div className="ab-by"><i>BGH</i><p><b>The Chairman</b><span>Bismillah Golden Homes</span></p></div>
            </Reveal>
          </div>
        </section>

        {/* VALUES */}
        <section className="container ab-values">
          <Reveal><span className="ab-kicker">What drives us</span><h2>Vision, mission &amp; values</h2></Reveal>
          <ul>
            {VALUES.map(([t, d], i) => (
              <Reveal as="li" key={t} delay={i * 80}>
                <i>0{i + 1}</i><h3>{t}</h3><p>{d}</p>
              </Reveal>
            ))}
          </ul>
        </section>

        {/* TIMELINE */}
        <section className="ab-time">
          <div className="container"><Reveal><span className="ab-kicker">Our legacy</span><h2>Milestones</h2></Reveal></div>
          <div className="ab-rail">
            {MILESTONES.map(([y, t, d, img]) => (
              <article className="ab-mile" key={y}>
                <img src={img} alt="" loading="lazy" />
                <div className="ab-mile-shade" />
                <b>{y}</b>
                <div><h3>{t}</h3><p>{d}</p></div>
              </article>
            ))}
          </div>
        </section>

        {/* TEAM */}
        <section className="container ab-team">
          <Reveal><span className="ab-kicker">Leadership</span><h2>The people behind Bismillah Golden</h2></Reveal>
          <div>
            {TEAM.map((r, i) => (
              <Reveal key={r} delay={i * 90} className="ab-person">
                <div className="ab-photo"><span>BGH</span></div>
                <h3>{r}</h3>
                <p>Bismillah Golden Homes</p>
              </Reveal>
            ))}
          </div>
        </section>

        {/* TESTIMONIALS */}
        <section className="ab-testi">
          <div className="container">
            <Reveal><span className="ab-kicker">Testimonials</span><h2>Words from our community</h2></Reveal>
            <div className="ab-testi-grid">
              <Reveal className="ab-feat">
                <span className="ab-mark">“</span>
                <blockquote>From the first viewing to handover, the team kept us informed at every step. We genuinely feel at home in Motor City.</blockquote>
                <p><b>Homeowner</b> · Motor City</p>
              </Reveal>
              <Reveal className="ab-small" delay={120}>
                <blockquote>A developer that delivers what it promises. The finishing and the community exceeded our expectations.</blockquote>
                <p><b>Property investor</b> · Dubai</p>
              </Reveal>
              <Reveal className="ab-small" delay={220}>
                <blockquote>Professional, responsive and genuinely invested in the community. Buying was simple.</blockquote>
                <p><b>First-time buyer</b> · Mirdad</p>
              </Reveal>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="ab-cta">
          <img src="/dhaka/banani-2.jpg" alt="" />
          <div className="ab-cta-shade" />
          <Reveal className="container ab-cta-in">
            <h2>Ready to find your home?</h2>
            <p>Speak with our team or explore our latest launches.</p>
            <div>
              <Link href="/latest-launches" className="hero-btn">View launches <ArrowRight size={16} /></Link>
              <Link href="/" className="hero-ghost">Back to home</Link>
            </div>
          </Reveal>
        </section>
      </main>
      <Footer />
    </>
  );
}
