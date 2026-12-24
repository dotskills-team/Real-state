"use client";


import { useEffect, useState } from "react";
import LangToggle from "./LangToggle";
import Link from "next/link";

export const NAV = [
  { label: "Latest Launches", href: "/latest-launches" },
  { label: "Communities", href: "/communities" },
  { label: "Buyer’s Guide", href: "/buyers-guide" },
  { label: "About Us", href: "/about-us" },
  { label: "Properties", href: "/properties" },
  { label: "Import Business", href: "/import-business" },
];

export default function Header({ solid = false }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`site-header ${scrolled || solid ? "is-scrolled" : ""}`}>
      <div className="container header-inner">
        {/* Logo */}
        <Link href="/" className="logo" aria-label="Bismillah Golden Homes Limited">
          <img className="logo-img" src="/logo.png" alt="" />
          <span className="logo-text">
            <strong>Bismillah Golden</strong>
            <em>Homes Limited</em>
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="main-nav" aria-label="Main nav">
          <ul>
            {NAV.map((item) => (
              <li key={item.href}>
                <Link href={item.href}>{item.label}</Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Right actions */}
        <div className="header-actions">
          <a href="https://wa.me/8801727644926" target="_blank" rel="noreferrer" className="action-link" aria-label="WhatsApp">
            <WhatsappIcon />
            <span>Whatsapp</span>
          </a>
          <a href="tel:+8801727644926" className="action-link" aria-label="Call">
            <PhoneIcon />
            <span>Call UP</span>
          </a>
          <LangToggle />
          <Link href="/login" className="login-link">Login</Link>
          <a href="#" className="btn btn-red book-btn">
            Book Now
          </a>
          <button
            className="burger"
            aria-label="Menu"
            onClick={() => setOpen((v) => !v)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div className={`mobile-menu ${open ? "show" : ""}`}>
        <ul>
          {NAV.map((item) => (
            <li key={item.href}>
              <Link href={item.href} onClick={() => setOpen(false)}>
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
        <div className="mobile-actions">
          <LangToggle className="lt-mobile" />
          <Link href="/login" className="btn" style={{ width: "100%", marginBottom: 10 }} onClick={() => setOpen(false)}>Login</Link>
          <a href="#" className="btn btn-red" style={{ width: "100%" }}>
            Book Now
          </a>
        </div>
      </div>
    </header>
  );
}

/* --- inline icons --- */
function WhatsappIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2a10 10 0 0 0-8.5 15.2L2 22l4.9-1.3A10 10 0 1 0 12 2zm0 18a8 8 0 0 1-4.1-1.1l-.3-.2-2.9.8.8-2.8-.2-.3A8 8 0 1 1 12 20zm4.4-6c-.2-.1-1.4-.7-1.6-.8s-.4-.1-.5.1-.6.8-.8 1-.3.2-.5.1a6.5 6.5 0 0 1-3.2-2.8c-.2-.4.2-.4.6-1.2.1-.1 0-.3 0-.4l-.7-1.7c-.2-.5-.4-.4-.5-.4h-.5a.9.9 0 0 0-.7.3A2.8 2.8 0 0 0 6 8.9a4.9 4.9 0 0 0 1 2.6 11 11 0 0 0 4.3 3.8c1.6.6 1.9.5 2.3.5s1.4-.6 1.6-1.1.2-1 .1-1.1l-.5-.2z" />
    </svg>
  );
}
function PhoneIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3-8.6A2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.9a2 2 0 0 1-.4 2.1L8.1 9.9a16 16 0 0 0 6 6l1.2-1.2a2 2 0 0 1 2.1-.5c.9.3 1.9.6 2.9.7a2 2 0 0 1 1.7 2z" />
    </svg>
  );
}
