"use client";

import { useState } from "react";
import { ArrowRight } from "./Icons";

const STEPS = ["Interest", "Preferences", "Details"];
const BEDS = ["Studio", "1", "2", "3", "4+"];
const WHEN = ["Immediately", "1–3 months", "3–6 months", "Just exploring"];
const INTERESTS = ["Takaya", "Mirdad", "Available Units", "Villas"];

export default function ContactForm() {
  const [interest, setInterest] = useState("Takaya");
  const [sent, setSent] = useState(false);
  const [step, setStep] = useState(0);
  const [budget, setBudget] = useState(800000);
  const [beds, setBeds] = useState("2");
  const [when, setWhen] = useState("1–3 months");
  const fmt = (n) => (n >= 1000000 ? (n / 1000000).toFixed(n % 1000000 ? 1 : 0) + "M" : n / 1000 + "K");
  const reset = () => { setSent(false); setStep(0); };

  return (
    <section className="gt pad" id="contact">
      <div className="container gt-wrap">
        <div className="gt-card">
          <aside className="gt-side">
            <img src="/launches/takaya.webp" alt="" />
            <div className="gt-side-shade" />
            <div className="gt-side-in">
              <span className="gt-pill">Get In Touch</span>
              <h2>Let’s build your future together.</h2>
              <p>
                Register your interest and our team will reach out with tailored guidance on our latest launches,
                available units and investment opportunities.
              </p>
              <ul className="gt-contacts">
                <li>
                  <i>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3-8.6A2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.9a2 2 0 0 1-.4 2.1L8.1 9.9a16 16 0 0 0 6 6l1.2-1.2a2 2 0 0 1 2.1-.5c.9.3 1.9.6 2.9.7a2 2 0 0 1 1.7 2z" /></svg>
                  </i>
                  <div><span>Call us</span><a href="tel:+8801727644926">01727-644926</a></div>
                </li>
                <li>
                  <i>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d="M21 12a9 9 0 0 1-13.3 7.9L3 21l1.2-4.5A9 9 0 1 1 21 12z" /></svg>
                  </i>
                  <div><span>WhatsApp</span><a href="https://wa.me/8801727644926" target="_blank" rel="noreferrer">Chat with our team</a></div>
                </li>
                <li>
                  <i>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.500C5 14.8 12 21 12 21z" /><circle cx="12" cy="9.5" r="2.5" /></svg>
                  </i>
                  <div><span>Visit us</span><a href="#">House 10, 3rd Floor, Road 28, Sector 7, Uttara, Dhaka</a></div>
                </li>
              </ul>
            </div>
          </aside>

          <div className="gt-form-wrap">
            {sent ? (
              <div className="gt-done">
                <div className="gt-check">
                  <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="m5 12.5 4.5 4.5L19 7.5" /></svg>
                </div>
                <h3>Thank you.</h3>
                <p>We have received your enquiry and a member of our team will be in touch shortly.</p>
                <ul className="gt-sum">
                  <li><span>Interested in</span><b>{interest}</b></li>
                  <li><span>Budget</span><b>Up to ${fmt(budget)}</b></li>
                  <li><span>Bedrooms</span><b>{beds}</b></li>
                  <li><span>Timeline</span><b>{when}</b></li>
                </ul>
                <button type="button" className="gt-again" onClick={reset}>Send another enquiry</button>
              </div>
            ) : (
              <form
                className="gt-form"
                onSubmit={(e) => {
                  e.preventDefault();
                  if (step < 2) setStep(step + 1);
                  else setSent(true);
                }}
              >
                <div className="gt-steps">
                  <div className="gt-bar"><span style={{ width: ((step + 1) / 3) * 100 + "%" }} /></div>
                  <ol>
                    {STEPS.map((t, i) => (
                      <li key={t} className={i === step ? "on" : i < step ? "done" : ""}>
                        <i>{i < step ? "✓" : i + 1}</i>{t}
                      </li>
                    ))}
                  </ol>
                </div>

                <div className="gt-pane" key={step}>
                  {step === 0 && (
                    <>
                      <h3>What are you looking for?</h3>
                      <div className="gt-opts">
                        {INTERESTS.map((i) => (
                          <button type="button" key={i} className={interest === i ? "on" : ""} onClick={() => setInterest(i)}>
                            <b>{i}</b>
                            <em>{interest === i ? "Selected" : "Select"}</em>
                          </button>
                        ))}
                      </div>
                    </>
                  )}

                  {step === 1 && (
                    <>
                      <h3>Tell us your preferences</h3>
                      <div className="gt-block">
                        <div className="gt-label"><span>Budget</span><b>Up to ${fmt(budget)}</b></div>
                        <input type="range" className="gt-range" min="150000" max="4000000" step="50000" value={budget} style={{ "--p": ((budget - 150000) / 3850000) * 100 + "%" }} onChange={(e) => setBudget(Number(e.target.value))} aria-label="Budget" />
                      </div>
                      <div className="gt-block">
                        <div className="gt-label"><span>Bedrooms</span></div>
                        <div className="gt-chips">{BEDS.map((b) => <button type="button" key={b} className={beds === b ? "on" : ""} onClick={() => setBeds(b)}>{b}</button>)}</div>
                      </div>
                      <div className="gt-block">
                        <div className="gt-label"><span>When are you looking to buy?</span></div>
                        <div className="gt-chips">{WHEN.map((w) => <button type="button" key={w} className={when === w ? "on" : ""} onClick={() => setWhen(w)}>{w}</button>)}</div>
                      </div>
                    </>
                  )}

                  {step === 2 && (
                    <>
                      <h3>Where can we reach you?</h3>
                      <div className="gt-row">
                        <label className="gt-field"><input type="text" placeholder=" " required /><span>First name</span></label>
                        <label className="gt-field"><input type="text" placeholder=" " required /><span>Last name</span></label>
                      </div>
                      <div className="gt-row">
                        <label className="gt-field"><input type="email" placeholder=" " required /><span>Email address</span></label>
                        <label className="gt-field"><input type="tel" placeholder=" " required /><span>Phone number</span></label>
                      </div>
                      <label className="gt-field"><textarea rows="2" placeholder=" " /><span>Your message (optional)</span></label>
                      <label className="gt-consent">
                        <input type="checkbox" required />
                        <span>I agree to be contacted by Bismillah Golden Homes about my enquiry.</span>
                      </label>
                    </>
                  )}
                </div>

                <div className="gt-nav">
                  {step > 0 ? (
                    <button type="button" className="gt-back" onClick={() => setStep(step - 1)}>← Back</button>
                  ) : <span />}
                  <button type="submit" className="gt-submit">
                    {step < 2 ? "Continue" : "Submit enquiry"} <ArrowRight size={16} />
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
