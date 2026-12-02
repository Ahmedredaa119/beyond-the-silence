import Logo from './Logo.jsx';
import Icon from './Icon.jsx';
import { NAV } from './Navbar.jsx';
import { SOURCES, TEAM } from '../data/content.js';

export default function Footer() {
  const links = TEAM[0].links;
  return (
    <footer className="footer">
      <div className="glow-line" />
      <div className="container footer__grid">
        <div className="footer__brand">
          <a href="#home" className="nav__brand">
            <Logo size={44} />
            <span className="nav__divider" />
            <span className="nav__word">BEYOND<br /><em>THE SILENCE</em></span>
          </a>
          <p>An interactive journey through the spacecraft NASA sent into space — and what happened to them. Made for curious kids and young explorers.</p>
          <div className="footer__social">
            <a className="icon-btn" href={links.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Icon name="Github" size={18} /></a>
            <a className="icon-btn" href={links.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Icon name="Linkedin" size={17} /></a>
            <a className="icon-btn" href={links.email} aria-label="Email"><Icon name="Mail" size={17} /></a>
            <a className="icon-btn icon-btn--wa" href={links.whatsapp} target="_blank" rel="noreferrer" aria-label="WhatsApp"><Icon name="Whatsapp" size={17} /></a>
          </div>
        </div>
        <div>
          <h4>Explore</h4>
          <ul>
            {NAV.map((n) => <li key={n.id}><a href={`#${n.id}`}>{n.label}</a></li>)}
            <li><a href="#team">Team</a></li>
          </ul>
        </div>
        <div>
          <h4>Data sources</h4>
          <ul>
            {SOURCES.map((s) => <li key={s.url}><a href={s.url} target="_blank" rel="noreferrer">{s.label}</a></li>)}
          </ul>
        </div>
        <div>
          <h4>Credits</h4>
          <p className="footer__small">A NASA Space Apps Challenge project. Not endorsed by NASA.</p>
          <p className="footer__small">Design & development: <b>{TEAM[0].name}</b></p>
          <a href="#home" className="btn btn--sm btn--ghost footer__top">Back to top <span className="btn-ico"><Icon name="ArrowUp" size={15} /></span></a>
        </div>
      </div>
      <div className="container footer__bottom">
        <span>© {new Date().getFullYear()} Beyond the Silence. All rights reserved.</span>
        <span className="footer__motto">Explore. Learn. Dream. <Icon name="Rocket" size={16} /></span>
      </div>
    </footer>
  );
}
