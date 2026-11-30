import { Instagram, Phone } from 'lucide-react';
import Brand from './Brand';
import ScrollReveal from './ScrollReveal';

const quickLinks = [
  ['About Us', '#top'],
  ['Core Services', '#services'],
  ['Other Services', '#spaces'],
];

export default function Footer() {
  return <footer className="site-footer">
    <div className="footer-main">
      <ScrollReveal className="footer-brand">
        <Brand light />
        <p>A place to train well, recover well, and keep moving forward.</p>
        <div className="footer-phones">
          <a href="tel:+919365906596" aria-label="Call BLU TURF at +91 93659 06596"><Phone size={19} strokeWidth={1.5} /><span><small>BLU TURF</small><strong>+91 93659 06596</strong></span></a>
          <a href="tel:+919901640495" aria-label="Call BLU WELLNESS and BLU CONVENTION CENTER at +91 99016 40495"><Phone size={19} strokeWidth={1.5} /><span><small>BLU WELLNESS &amp; BLU CONVENTION CENTER</small><strong>+91 99016 40495</strong></span></a>
        </div>
      </ScrollReveal>

      <ScrollReveal as="nav" className="footer-column" aria-label="Quick links" delay={.09}>
        <h2>Quick Links</h2>
        {quickLinks.map(([label, href]) => <a key={label} href={href}>{label}</a>)}
      </ScrollReveal>

      <ScrollReveal className="footer-column footer-follow" delay={.18}>
        <h2>Follow Us</h2>
        <p>See what’s happening at BLU WELLNESS.</p>
        <div className="footer-social-links">
          <a className="footer-instagram" href="https://www.instagram.com/blu_wellness_/" target="_blank" rel="noopener noreferrer" aria-label="Follow Blu Wellness on Instagram" title="Blu Wellness">
            <Instagram size={21} strokeWidth={1.8} />
          </a>
        </div>
      </ScrollReveal>
    </div>

    <div className="footer-bottom">© 2025 Blu Wellness. All Rights Reserved.</div>
  </footer>;
}
