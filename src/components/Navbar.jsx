import { useEffect, useState } from 'react';
import Icon from './Icon.jsx';
import Logo from './Logo.jsx';
import './navbar.css';

export const NAV = [
  { id: 'home', label: 'Home', icon: 'House' },
  { id: 'explore', label: 'Explore', icon: 'Compass' },
  { id: 'museum', label: '3D Museum', icon: 'Box' },
  { id: 'timeline', label: 'Timeline', icon: 'Clock' },
  { id: 'discover', label: 'Discover', icon: 'Lightbulb' },
  { id: 'about', label: 'About', icon: 'Users' },
];

export default function Navbar({ active }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  // map sub-sections to their nav parent
  const current = { mission: 'about', team: 'about', quiz: 'discover' }[active] || active;

  return (
    <header className={`nav ${scrolled ? 'is-scrolled' : ''} ${open ? 'is-open' : ''}`}>
      <div className="nav__inner">
        <a href="#home" className="nav__brand" aria-label="Beyond the Silence — home" onClick={() => setOpen(false)}>
          <Logo size={40} />
          <span className="nav__divider" />
          <span className="nav__word">
            BEYOND<br />
            <em>THE SILENCE</em>
          </span>
        </a>

        <nav className="nav__links" aria-label="Main">
          {NAV.map((n) => (
            <a key={n.id} href={`#${n.id}`} className={`nav__link ${current === n.id ? 'is-active' : ''}`} onClick={() => setOpen(false)} aria-current={current === n.id ? 'true' : undefined}>
              <Icon name={n.icon} size={17} />
              <span>{n.label}</span>
            </a>
          ))}
        </nav>

        <a href="#quiz" className="nav__cta">
          <Icon name="Trophy" size={16} /> Take the Quiz
        </a>

        <button className="nav__burger icon-btn" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen((o) => !o)}>
          <Icon name={open ? 'X' : 'Menu'} size={22} />
        </button>
      </div>
      <div className="nav__scrim" onClick={() => setOpen(false)} />
    </header>
  );
}
