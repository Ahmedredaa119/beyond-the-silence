import { useEffect, useState } from 'react';
import { SPACECRAFT, STATUS } from '../data/spacecraft.js';
import CraftViewer from './CraftViewer.jsx';
import Icon from './Icon.jsx';

const TABS = [
  { id: 'overview', label: 'Overview', icon: 'BookOpen' },
  { id: 'discoveries', label: 'Discoveries', icon: 'Sparkles' },
  { id: 'after', label: 'What happened next?', icon: 'Orbit' },
];

export default function CraftModal({ id, onClose, onNavigate, onOpenMuseum }) {
  const [tab, setTab] = useState('overview');
  const i = SPACECRAFT.findIndex((c) => c.id === id);
  const c = SPACECRAFT[i];
  const st = STATUS[c.status];
  const go = (d) => {
    onNavigate(SPACECRAFT[(i + d + SPACECRAFT.length) % SPACECRAFT.length].id);
    setTab('overview');
  };

  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const key = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') go(1);
      if (e.key === 'ArrowLeft') go(-1);
    };
    window.addEventListener('keydown', key);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', key);
    };
  });

  return (
    <div className="modal" role="dialog" aria-modal="true" aria-label={`${c.name} details`} onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal__box craft-modal glass hud">
        <button className="icon-btn modal__close" onClick={onClose} aria-label="Close"><Icon name="X" /></button>

        <div className="craft-modal__visual">
          <CraftViewer model={c.model} padding={1.05} />
          <div className="craft-modal__stats">
            {c.stats.map((s) => (
              <div key={s.label}>
                <small>{s.label}</small>
                <b>{s.value}</b>
              </div>
            ))}
          </div>
        </div>

        <div className="craft-modal__body">
          <span className={`badge badge--${st.tone}`}>{st.label}</span>
          <h3>{c.name}</h3>
          <p className="craft-modal__tag">{c.tagline}</p>

          <dl className="craft-modal__facts">
            <div><dt><Icon name="Rocket" size={16} /> Launch</dt><dd>{c.launch}</dd></div>
            <div><dt><Icon name="Target" size={16} /> Purpose</dt><dd>{c.purpose}</dd></div>
          </dl>

          <div className="craft-modal__tabs" role="tablist">
            {TABS.map((t) => (
              <button key={t.id} role="tab" aria-selected={tab === t.id} className={`chip ${tab === t.id ? 'is-active' : ''}`} onClick={() => setTab(t.id)}>
                <Icon name={t.icon} size={15} /> {t.label}
              </button>
            ))}
          </div>

          <div className="craft-modal__panel" key={tab + c.id}>
            {tab === 'overview' && <p>{c.overview}</p>}
            {tab === 'discoveries' && (
              <ul className="ticks">
                {c.discoveries.map((d) => (
                  <li key={d}><Icon name="Star" size={15} /> {d}</li>
                ))}
              </ul>
            )}
            {tab === 'after' && <p>{c.afterMission}</p>}
          </div>

          <p className="craft-modal__fun"><Icon name="Lightbulb" size={18} /> <span><b>Fun fact:</b> {c.funFact}</span></p>

          <div className="craft-modal__foot">
            <button className="icon-btn" onClick={() => go(-1)} aria-label="Previous spacecraft"><Icon name="ChevronLeft" /></button>
            <button className="btn btn--sm" onClick={() => onOpenMuseum(c.model)}>
              Explore in 3D <span className="btn-ico"><Icon name="Rotate3d" size={15} /></span>
            </button>
            <button className="icon-btn" onClick={() => go(1)} aria-label="Next spacecraft"><Icon name="ChevronRight" /></button>
          </div>
        </div>
      </div>
    </div>
  );
}
