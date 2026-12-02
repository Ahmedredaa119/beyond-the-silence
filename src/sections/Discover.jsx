import { useEffect, useMemo, useRef, useState } from 'react';
import { FACTS, FACT_CATEGORIES } from '../data/content.js';
import { SceneHost, makeStars } from '../three/SceneHost.js';
import { saturn } from '../three/models.js';
import Icon from '../components/Icon.jsx';
import Quiz from './Quiz.jsx';
import './discover.css';

function SaturnScene() {
  const ref = useRef(null);
  useEffect(() => {
    const host = new SceneHost(ref.current, { fov: 30, controls: true, autoRotate: true });
    host.controls.autoRotateSpeed = 0.6;
    host.camera.position.set(0, 1.6, 9);
    const s = saturn(1.5);
    host.scene.add(s, makeStars(500, 60));
    host.keyLight.position.set(-4, 3, 6);
    host.keyLight.intensity = 3.4;
    host.scene.environmentIntensity = 1;
    host.onFrame((dt) => (s.children[0].rotation.y += dt * 0.25));
    return () => host.dispose();
  }, []);
  return <div className="saturn" ref={ref} aria-hidden="true" />;
}

function FactCard({ f, i }) {
  const [open, setOpen] = useState(false);
  return (
    <article className={`fact glass spot ${open ? 'is-open' : ''}`} style={{ '--d': `${(i % 4) * 0.06}s` }}>
      <div className="fact__front">
        <div className={`planet planet--${f.planet}`} />
        <span className="fact__cat">{f.category}</span>
        <h3>{f.title}</h3>
        <p>{f.fact}</p>
      </div>
      <div className="fact__back">
        <p>{f.more}</p>
      </div>
      <button className="fact__btn" onClick={() => setOpen((o) => !o)} aria-expanded={open}>
        {open ? 'Back' : 'Learn More'} <Icon name={open ? 'RotateCcw' : 'ArrowRight'} size={15} />
      </button>
    </article>
  );
}

export default function Discover() {
  const [cat, setCat] = useState('All');
  const [daily, setDaily] = useState(() => Math.floor(Math.random() * FACTS.length));
  const list = useMemo(() => FACTS.filter((f) => cat === 'All' || f.category === cat), [cat]);
  const df = FACTS[daily];
  const nextFact = () => setDaily((d) => {
    let n = d;
    while (n === d) n = Math.floor(Math.random() * FACTS.length);
    return n;
  });

  return (
    <section id="discover" className="section discover">
      <div className="container">
        <div className="dyk glass hud reveal">
          <SaturnScene />
          <div className="dyk__body">
            <p className="eyebrow">Fun space facts</p>
            <h2 className="title-xl">Did You <span className="grad">Know?</span></h2>
            <div className="dyk__fact" key={daily}>
              <span className="dyk__star"><Icon name="Star" size={18} /></span>
              <div>
                <h3>{df.title}</h3>
                <p>{df.fact} {df.more}</p>
              </div>
            </div>
            <div className="dyk__actions">
              <button className="btn" onClick={nextFact}>
                Next Fact <span className="btn-ico"><Icon name="Shuffle" size={16} /></span>
              </button>
              <a href="#quiz" className="btn btn--ghost btn--plain"><Icon name="Trophy" size={17} /> Take the Quiz</a>
            </div>
          </div>
        </div>

        <div className="discover__head reveal">
          <h3 className="discover__h">Explore amazing facts</h3>
          <div className="chips" role="tablist">
            {FACT_CATEGORIES.map((c) => (
              <button key={c} role="tab" aria-selected={cat === c} className={`chip ${cat === c ? 'is-active' : ''}`} onClick={() => setCat(c)}>{c}</button>
            ))}
          </div>
        </div>

        <div className="facts">
          {list.map((f, i) => <FactCard key={f.title} f={f} i={i} />)}
        </div>

        <Quiz />
      </div>
    </section>
  );
}
