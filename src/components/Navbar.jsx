'use client';

import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import Brand from './Brand';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll(); window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  const close = () => setOpen(false);
  return <header className={`site-header${scrolled ? ' is-scrolled' : ''}`}>
    <nav className="nav-shell" aria-label="Main navigation">
      <Brand />
      <div className={`nav-links${open ? ' nav-open' : ''}`}>
        <a href="#top" onClick={close}>About Us</a>
        <a href="#services" onClick={close}>Services</a>
        <a className="nav-book" href="#spaces" onClick={close}>Book Now <span aria-hidden="true">↗</span></a>
      </div>
      <button className="menu-toggle" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
    </nav>
  </header>;
}
