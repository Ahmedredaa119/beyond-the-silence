import { useEffect, useRef, useState } from 'react';
import { TIMELINE } from '../data/content.js';
import { findCraft } from '../data/spacecraft.js';
import { useThumbnail } from '../three/thumbnails.js';
import Icon from '../components/Icon.jsx';
import './timeline.css';

function Node({ m, i, active, done, onClick }) {
  const img = useThumbnail(m.model);
  return (
    <li className={`tl-node ${active ? 'is-active' : ''} ${done ? 'is-done' : ''} ${m.era === 'present' ? 'is-present' : ''}`}>
      <button onClick={onClick} aria-current={active ? 'step' : undefined}>
        <span className="tl-node__img">{img ? <img src={img} alt="" /> : null}</span>
        <span className="tl-node__dot" />
        <span className="tl-node__year">{m.year}</span>
        <span className="tl-node__title">{m.title}</span>
        <span className="tl-node__short">{m.short}</span>
      </button>
    </li>
  );
}

export default function Timeline({ onOpenCraft }) {
  const [sel, setSel] = useState(0);
  const [more, setMore] = useState(false);
  const trackRef = useRef(null);
  const panelRef = useRef(null);
  const m = TIMELINE[sel];
  const img = useThumbnail(m.model);
  const craft = m.craft && findCraft(m.craft);

  const choose = (i, scrollPanel) => {
    setSel(i);
    setMore(false);
    if (scrollPanel && window.innerWidth < 900) panelRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  useEffect(() => {
    const track = trackRef.current;
    const node = track?.children[sel + 1];
    if (node && window.innerWidth >= 900) track.scrollTo({ left: node.offsetLeft - track.clientWidth / 2 + node.clientWidth / 2, behavior: 'smooth' });
  }, [sel]);

  return (
    <section id="timeline" className="section timeline">
      <div className="container">
        <div className="section-head section-head--center reveal">
          <p className="eyebrow">Journey through time</p>
          <h2 className="title-xl">The History of <span className="grad">Space Exploration</span></h2>
          <p className="lead">From the very first steps to distant planets — explore NASA’s greatest milestones from 1958 to today.</p>
        </div>

        <div className="reveal" ref={panelRef}><div className="tl-panel glass hud" key={sel}>
          <div className="tl-panel__art">
            <span className="tl-panel__year">{m.year}</span>
            {img && <img src={img} alt={m.title} />}
          </div>
          <div className="tl-panel__body">
            <span className={`badge ${m.era === 'present' ? 'badge--green' : 'badge--cyan'}`}>{m.era === 'present' ? 'Ongoing missions' : 'Past milestone'}</span>
            <h3>{m.title}</h3>
            <p className="tl-panel__short">{m.short}</p>
            <div className={`tl-panel__more ${more ? 'is-open' : ''}`}>
              <p>{m.details}</p>
            </div>
            <div className="tl-panel__actions">
              <button className="btn btn--sm" onClick={() => setMore((v) => !v)} aria-expanded={more}>
                {more ? 'Show Less' : 'Learn More'} <span className="btn-ico"><Icon name={more ? 'ArrowUp' : 'ArrowRight'} size={15} /></span>
              </button>
              {craft && (
                <button className="btn btn--sm btn--ghost" onClick={() => onOpenCraft(craft.model)}>
                  See {craft.name} in 3D <span className="btn-ico"><Icon name="Rotate3d" size={15} /></span>
                </button>
              )}
            </div>
          </div>
          <div className="tl-panel__nav">
            <button className="icon-btn" onClick={() => choose(Math.max(0, sel - 1))} disabled={sel === 0} aria-label="Previous milestone"><Icon name="ChevronLeft" /></button>
            <span>{sel + 1} / {TIMELINE.length}</span>
            <button className="icon-btn" onClick={() => choose(Math.min(TIMELINE.length - 1, sel + 1))} disabled={sel === TIMELINE.length - 1} aria-label="Next milestone"><Icon name="ChevronRight" /></button>
          </div>
        </div>
        </div>

        <ol className="tl-track reveal" ref={trackRef} style={{ '--p': sel / (TIMELINE.length - 1) }}>
          <span className="tl-track__line" aria-hidden="true" />
          {TIMELINE.map((t, i) => (
            <Node key={t.year} m={t} i={i} active={i === sel} done={i < sel} onClick={() => choose(i, true)} />
          ))}
        </ol>
      </div>
    </section>
  );
}
