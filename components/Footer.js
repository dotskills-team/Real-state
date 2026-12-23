import { Instagram, Youtube } from "./Icons";
const COLS = [
  {
    title: "Company",
    links: ["About Us", "Properties", "News & Media", "Careers", "Contact Us"],
  },
  {
    title: "Developments",
    links: ["Takaya", "Mirdad", "Green Community", "Uptown Motor City", "Latest Inventory"],
  },
  {
    title: "Communities",
    links: ["Motor City", "Green Community", "Uptown Mirdif", "The Villas Community"],
  },
  {
    title: "Resources",
    links: ["Buyer’s Guide", "3D Tours", "Floor Plans", "Favourites", "Book a Call"],
  },
];

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="awards">
        <div className="container awards-row">
          <span>Prime Location</span>
          <span>Trusted Developer</span>
          <span>Quality Living</span>
          <span>Secure Investment</span>
        </div>
      </div>

      <div className="container footer-main">
        <div className="footer-brand">
          <a href="#" className="logo logo-footer">
            <img className="logo-img" src="/logo.png" alt="" />
          <span className="logo-text">
            <strong>Bismillah Golden</strong>
            <em>Homes Limited</em>
          </span>
          </a>
          <p>
            Land property, shared plots and ready flat sales. Prime locations, trusted development, quality living
            and secure investment.
          </p>
          <ul className="footer-contact">
            <li><span>Call</span><a href="tel:+8801727644926">01727-644926</a></li>
            <li><span>Address</span><a href="#">House 10, 3rd Floor, Road 28, Sector 7, Uttara, Dhaka, Bangladesh</a></li>
          </ul>
          <div className="socials">
            <a href="#" aria-label="Facebook">f</a>
            <a href="#" aria-label="Instagram"><Instagram /></a>
            <a href="#" aria-label="LinkedIn">in</a>
            <a href="#" aria-label="YouTube"><Youtube /></a>
          </div>
        </div>

        {COLS.map((c) => (
          <div className="footer-col" key={c.title}>
            <h4>{c.title}</h4>
            <ul>
              {c.links.map((l) => (
                <li key={l}>
                  <a href="#">{l}</a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="footer-bottom">
        <div className="container footer-bottom-row">
          <span>© {new Date().getFullYear()} Bismillah Golden Homes Limited. All rights reserved.</span>
          <div className="legal">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms &amp; Conditions</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
