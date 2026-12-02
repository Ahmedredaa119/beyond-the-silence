import { useMemo, useRef, useState } from 'react';
import { SPACECRAFT, CATEGORIES, STATUS } from '../data/spacecraft.js';
import { useThumbnail } from '../three/thumbnails.js';
import CraftViewer from '../components/CraftViewer.jsx';
import CraftModal from '../components/CraftModal.jsx';
import Icon from '../components/Icon.jsx';
import './explore.css';

function CraftCard({ craft, active, onSelect, onLearn }) {
  const thumb = useThumbnail(craft.model);
  const img = craft.image || thumb;
  const st = STATUS[craft.status];
  return (
    <article className={`craft-card glass spot ${active ? 'is-active' : ''}`} onMouseEnter={() => onSelect(craft.id, false)}>
      <button className="craft-card__hit" onClick={() => onSelect(craft.id, true)} aria-label={`Show ${craft.name}`} />
      <div className="craft-card__img">{img ? <img src={img} alt={craft.name} loading="lazy" /> : <span className="feature__ph" />}</div>
      <div className="craft-card__body">
        <span className={`badge badge--${st.tone}`}>{st.label}</span>
        <h3>{craft.name}</h3>
        <p className="craft-card__years">{craft.years}</p>
        <p className="craft-card__desc">{craft.short}</p>
        <button className="btn btn--sm" onClick={() => onLearn(craft.id)}>
          Learn More <span className="btn-ico"><Icon name="ArrowRight" size={15} /></span>
        </button>
      </div>
    </article>
  );
}

export default function Explore({ onOpenMuseum }) {
  const [query, setQuery] = useState('');
  const [cat, setCat] = useState('all');
  const [selected, setSelected] = useState('space-shuttle');
  const [modal, setModal] = useState(null);
  const stageRef = useRef(null);
  const rowRef = useRef(null);

  const list = useMemo(() => {
    const q = query.trim().toLowerCase();
    return SPACECRAFT.filter((c) => (cat === 'all' || c.category === cat) && (!q || `${c.name} ${c.tagline} ${c.short}`.toLowerCase().includes(q)));
  }, [query, cat]);

  const craft = SPACECRAFT.find((c) => c.id === selected);
  const idx = SPACECRAFT.indexOf(craft);
  const step = (d) => setSelected(SPACECRAFT[(idx + d + SPACECRAFT.length) % SPACECRAFT.length].id);

  const select = (id, scroll) => {
    setSelected(id);
    if (scroll && window.innerWidth < 900) stageRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  const scrollRow = (d) => rowRef.current?.scrollBy({ left: d * rowRef.current.clientWidth * 0.8, behavior: 'smooth' });

  return (
    <section id="explore" className="section explore">
      <div className="container">
        <div className="explore__top">
          <div className="explore__intro reveal">
            <p className="eyebrow">Explore the spacecraft</p>
            <h2 className="title-xl">
              Discover NASA’s <span className="grad">Legendary Missions</span>
            </h2>
            <p className="lead">Explore the spacecraft that changed our understanding of space. Hover over a spacecraft to see it — tap <b>Learn More</b> to read its whole story.</p>

            <div className="explore__nav">
              <button className="icon-btn" onClick={() => step(-1)} aria-label="Previous spacecraft"><Icon name="ChevronLeft" /></button>
              <span className="explore__count"><b>{String(idx + 1).padStart(2, '0')}</b> / {String(SPACECRAFT.length).padStart(2, '0')}</span>
              <button className="icon-btn" onClick={() => step(1)} aria-label="Next spacecraft"><Icon name="ChevronRight" /></button>
            </div>
          </div>

          <div className="explore__stage reveal" ref={stageRef}>
            <CraftViewer model={craft.model} />
            <p className="explore__hint"><Icon name="Move" size={15} /> Drag to rotate</p>
            <div className="explore__info glass hud" key={craft.id}>
              <span className={`badge badge--${STATUS[craft.status].tone}`}>{STATUS[craft.status].label}</span>
              <h3>{craft.name}</h3>
              <p className="explore__years">({craft.years})</p>
              <p>{craft.tagline}</p>
              <div className="explore__info-actions">
                <button className="btn btn--sm" onClick={() => setModal(craft.id)}>
                  Learn More <span className="btn-ico"><Icon name="ArrowRight" size={15} /></span>
                </button>
                <button className="icon-btn" onClick={() => onOpenMuseum(craft.model)} aria-label={`View ${craft.name} in the 3D Museum`} title="Open in 3D Museum">
                  <Icon name="Rotate3d" size={18} />
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="explore__tools reveal">
          <label className="search">
            <Icon name="Search" size={18} />
            <input type="search" placeholder="Search spacecraft… (e.g. Voyager)" value={query} onChange={(e) => setQuery(e.target.value)} aria-label="Search spacecraft" />
          </label>
          <div className="chips" role="tablist" aria-label="Filter by category">
            {CATEGORIES.map((c) => (
              <button key={c.id} role="tab" aria-selected={cat === c.id} className={`chip ${cat === c.id ? 'is-active' : ''}`} onClick={() => setCat(c.id)}>
                {c.label}
              </button>
            ))}
          </div>
        </div>

        <div className="explore__rowwrap">
          <button className="icon-btn explore__arrow explore__arrow--l" onClick={() => scrollRow(-1)} aria-label="Scroll left"><Icon name="ChevronLeft" /></button>
          <div className="explore__row" ref={rowRef}>
            {list.map((c) => (
              <CraftCard key={c.id} craft={c} active={c.id === selected} onSelect={select} onLearn={setModal} />
            ))}
            {!list.length && (
              <div className="explore__empty glass">
                <Icon name="Satellite" size={34} />
                <p>No spacecraft found for “{query}”. Try another name!</p>
              </div>
            )}
          </div>
          <button className="icon-btn explore__arrow explore__arrow--r" onClick={() => scrollRow(1)} aria-label="Scroll right"><Icon name="ChevronRight" /></button>
        </div>
      </div>

      {modal && (
        <CraftModal
          id={modal}
          onClose={() => setModal(null)}
          onNavigate={setModal}
          onOpenMuseum={(m) => {
            setModal(null);
            onOpenMuseum(m);
          }}
        />
      )}
    </section>
  );
}
