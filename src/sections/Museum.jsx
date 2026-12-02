import { useCallback, useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { SceneHost, makePlatform } from '../three/SceneHost.js';
import { buildModel } from '../three/models.js';
import { HOTSPOTS } from '../three/hotspots.js';
import { glowSprite } from '../three/textures.js';
import { SPACECRAFT } from '../data/spacecraft.js';
import Icon from '../components/Icon.jsx';
import './museum.css';

// One entry per 3D model (Voyager 1 & 2 share a model).
export const MUSEUM_CRAFT = SPACECRAFT.filter((c, i, a) => a.findIndex((x) => x.model === c.model) === i);

const TUTORIAL = [
  { icon: 'Move', title: 'Drag to rotate', text: 'Hold the mouse button (or your finger) on the spacecraft and move it around to spin it.' },
  { icon: 'ZoomIn', title: 'Scroll or pinch to zoom', text: 'Use the mouse wheel, pinch with two fingers, or press the + and − buttons.' },
  { icon: 'MousePointerClick', title: 'Click the glowing points', text: 'Each glowing hotspot is an important part. Click it to learn what it does in the side panel.' },
  { icon: 'Play', title: 'Show Me How It Works', text: 'Press the button in the panel to play an animation of that part in action.' },
];

const CYAN = new THREE.Color(0x45dfff);

export default function Museum({ model, setModel }) {
  const stageRef = useRef(null);
  const canvasRef = useRef(null);
  const dotsRef = useRef([]);
  const api = useRef({});
  const [selected, setSelected] = useState(null);
  const [rotating, setRotating] = useState(true);
  const [tour, setTour] = useState(false);
  const [tutorial, setTutorial] = useState(-1);
  const [playing, setPlaying] = useState(false);

  const craft = MUSEUM_CRAFT.find((c) => c.model === model) || MUSEUM_CRAFT[0];
  const spots = HOTSPOTS[craft.model] || [];
  const active = spots.find((s) => s.id === selected);
  const idx = MUSEUM_CRAFT.indexOf(craft);

  // ---------- scene setup (once) ----------
  useEffect(() => {
    const host = new SceneHost(canvasRef.current, { controls: true, zoom: true, autoRotate: true, fov: 34 });
    const { scene, camera, controls } = host;
    controls.autoRotateSpeed = 0.9;
    controls.minDistance = 4;
    controls.maxDistance = 14;
    const platform = makePlatform(2.7);
    platform.position.y = -2.15;
    scene.add(platform);
    const fx = new THREE.Group();
    scene.add(fx);

    const state = { model: null, center: new THREE.Vector3(), spots: [], effects: [], highlight: null, pulse: 0, focus: null };
    const tmp = new THREE.Vector3(), camDir = new THREE.Vector3(), rel = new THREE.Vector3();

    const toWorld = (p) => state.model.localToWorld(new THREE.Vector3(...p).sub(state.center));

    const setPartEmissive = (part, amount) => {
      state.model?.traverse((o) => {
        if (o.isMesh && o.material.emissive && o.userData.baseEmissive === undefined) {
          o.userData.baseEmissive = o.material.emissive.clone();
          o.userData.baseEI = o.material.emissiveIntensity;
        }
        if (o.isMesh && o.material.emissive) {
          if (part && o.userData.part === part) {
            o.material.emissive.copy(CYAN);
            o.material.emissiveIntensity = amount;
          } else {
            o.material.emissive.copy(o.userData.baseEmissive);
            o.material.emissiveIntensity = o.userData.baseEI;
          }
        }
      });
    };

    const load = (key) => {
      if (state.model) {
        scene.remove(state.model);
        state.model.traverse((o) => o.isMesh && o.geometry.dispose());
      }
      fx.clear();
      state.effects = [];
      const m = buildModel(key);
      const box = new THREE.Box3().setFromObject(m);
      const size = box.getSize(new THREE.Vector3());
      state.center = box.getCenter(new THREE.Vector3());
      m.children[0].position.sub(state.center);
      const fit = 4.1 / Math.max(size.x, size.y, size.z);
      m.scale.setScalar(fit * 0.5);
      m.userData.fit = fit;
      m.userData.intro = 0;
      m.rotation.y = key === 'voyager' ? -0.9 : -0.4;
      scene.add(m);
      state.model = m;
      state.spots = HOTSPOTS[key] || [];
      state.highlight = null;
      state.focus = null;
      api.current.reset();
    };

    api.current.reset = () => {
      camera.position.set(5.2, 2.2, 8.6);
      controls.target.set(0, -0.1, 0);
      state.focus = null;
    };
    api.current.zoom = (f) => {
      const d = camera.position.clone().sub(controls.target);
      const len = THREE.MathUtils.clamp(d.length() * f, controls.minDistance, controls.maxDistance);
      camera.position.copy(controls.target).add(d.setLength(len));
    };
    api.current.rotate = (on) => (controls.autoRotate = on);
    api.current.load = load;
    api.current.highlight = (part) => {
      state.highlight = part;
      setPartEmissive(part, 0.35);
      if (part) {
        const s = state.spots.find((x) => x.id === part);
        if (s) state.focus = toWorld(s.pos).multiplyScalar(0.45);
      } else state.focus = null;
    };

    // ---------- "Show me how it works" effects ----------
    const additive = (color, opacity = 1) => new THREE.MeshBasicMaterial({ color, transparent: true, opacity, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide });
    api.current.play = (spot) => {
      const e = spot.effect || { type: 'glow' };
      const at = toWorld(spot.pos);
      const life = 3.2;
      state.pulse = life;
      if (e.type === 'signal') {
        const dir = new THREE.Vector3(...e.dir).normalize();
        for (let i = 0; i < 4; i++) {
          const ring = new THREE.Mesh(new THREE.RingGeometry(0.2, 0.26, 48), additive(0x45dfff, 0));
          ring.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), dir);
          ring.position.copy(at);
          fx.add(ring);
          state.effects.push({ obj: ring, t: -i * 0.55, life: 2.2, repeat: life, update: (o, k) => {
            o.position.copy(at).addScaledVector(dir, k * 3.2);
            o.scale.setScalar(1 + k * 7);
            o.material.opacity = Math.sin(k * Math.PI) * 0.9;
          } });
        }
      } else if (e.type === 'beam') {
        const a = toWorld(e.from), b = toWorld(e.to);
        const len = a.distanceTo(b);
        const beam = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, len, 12, 1, true), additive(0x6fe8ff, 0));
        beam.position.copy(a).add(b).multiplyScalar(0.5);
        beam.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), b.clone().sub(a).normalize());
        const halo = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, len, 12, 1, true), additive(0x087bff, 0));
        halo.position.copy(beam.position);
        halo.quaternion.copy(beam.quaternion);
        fx.add(beam, halo);
        state.effects.push({ obj: beam, t: 0, life, update: (o, k) => (o.material.opacity = Math.min(1, k * 6, (1 - k) * 4) * (0.75 + Math.sin(k * 60) * 0.25)) });
        state.effects.push({ obj: halo, t: 0, life, update: (o, k) => (o.material.opacity = Math.min(1, k * 6, (1 - k) * 4) * 0.35) });
        for (let i = 0; i < 5; i++) {
          const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowSprite(), color: 0x9ff0ff, blending: THREE.AdditiveBlending, transparent: true, depthWrite: false }));
          sp.scale.setScalar(0.45);
          fx.add(sp);
          state.effects.push({ obj: sp, t: -i * 0.18, life: 0.9, repeat: life, update: (o, k) => {
            o.position.lerpVectors(a, b, k);
            o.material.opacity = Math.sin(k * Math.PI);
          } });
        }
      } else if (e.type === 'thrust') {
        const dir = new THREE.Vector3(...e.dir).normalize();
        for (let i = 0; i < 46; i++) {
          const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowSprite(), color: i % 3 ? 0xffa040 : 0x8fd8ff, blending: THREE.AdditiveBlending, transparent: true, depthWrite: false }));
          const spread = new THREE.Vector3((Math.random() - 0.5) * 0.5, (Math.random() - 0.5) * 0.5, (Math.random() - 0.5) * 0.5);
          fx.add(sp);
          state.effects.push({ obj: sp, t: -Math.random() * 0.8, life: 0.8, repeat: life, update: (o, k) => {
            o.position.copy(at).addScaledVector(dir, k * 2.2).addScaledVector(spread, k * 2);
            o.scale.setScalar(0.5 * (1 - k * 0.6));
            o.material.opacity = (1 - k) * 0.9;
          } });
        }
      }
      const flash = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowSprite(), color: 0x45dfff, blending: THREE.AdditiveBlending, transparent: true, depthWrite: false }));
      flash.position.copy(at);
      fx.add(flash);
      state.effects.push({ obj: flash, t: 0, life: 0.9, repeat: life, update: (o, k) => {
        o.scale.setScalar(0.4 + k * 1.6);
        o.material.opacity = 1 - k;
      } });
    };

    host.onFrame((dt, t) => {
      platform.userData.spin.rotation.z += dt * 0.5;
      const m = state.model;
      if (!m) return;
      if (m.userData.intro < 1) {
        m.userData.intro = Math.min(1, m.userData.intro + dt * 1.8);
        const e = 1 - Math.pow(1 - m.userData.intro, 3);
        m.scale.setScalar(m.userData.fit * (0.5 + 0.5 * e));
        m.position.y = (1 - e) * 1.5;
      }
      if (state.focus) controls.target.lerp(state.focus, 0.05);

      // effects
      for (let i = state.effects.length - 1; i >= 0; i--) {
        const ef = state.effects[i];
        ef.t += dt;
        if (ef.repeat !== undefined) ef.repeat -= dt;
        if (ef.t < 0) { ef.obj.visible = false; continue; }
        ef.obj.visible = true;
        let k = ef.t / ef.life;
        if (k >= 1) {
          if (ef.repeat > 0) { ef.t = 0; k = 0; }
          else {
            fx.remove(ef.obj);
            ef.obj.geometry?.dispose();
            ef.obj.material.dispose();
            state.effects.splice(i, 1);
            continue;
          }
        }
        ef.update(ef.obj, k);
      }
      if (state.pulse > 0) {
        state.pulse -= dt;
        setPartEmissive(state.highlight, 0.6 + Math.sin(t * 9) * 0.5);
        if (state.pulse <= 0) {
          setPartEmissive(state.highlight, 0.35);
          api.current.onDone?.();
        }
      }

      // hotspot overlay
      camDir.copy(camera.position).sub(controls.target).normalize();
      const w = host.width, h = host.height;
      state.spots.forEach((s, i) => {
        const el = dotsRef.current[i];
        if (!el) return;
        tmp.copy(toWorld(s.pos));
        rel.copy(tmp).normalize();
        const facing = rel.dot(camDir);
        tmp.project(camera);
        const x = (tmp.x * 0.5 + 0.5) * w, y = (-tmp.y * 0.5 + 0.5) * h;
        el.style.transform = `translate3d(${x}px, ${y}px, 0)`;
        el.classList.toggle('is-behind', facing < -0.35);
        el.classList.toggle('is-left', x < w / 2);
      });
    });

    api.current.host = host;
    load(model);
    const stop = () => api.current.onUser?.();
    host.renderer.domElement.addEventListener('pointerdown', stop);
    return () => host.dispose();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // ---------- react to model changes ----------
  const first = useRef(true);
  useEffect(() => {
    if (first.current) { first.current = false; return; }
    api.current.load?.(craft.model);
    setSelected(null);
    setPlaying(false);
  }, [craft.model]);

  useEffect(() => {
    api.current.highlight?.(selected);
  }, [selected, craft.model]);

  useEffect(() => {
    api.current.rotate?.(rotating && !selected);
  }, [rotating, selected]);

  const showMe = useCallback(() => {
    if (!active) return;
    setPlaying(true);
    api.current.onDone = () => setPlaying(false);
    api.current.play(active);
  }, [active]);

  // ---------- guided tour ----------
  useEffect(() => {
    api.current.onUser = () => setTour(false);
    if (!tour) return;
    let i = 0;
    const next = () => {
      const s = spots[i % spots.length];
      setSelected(s.id);
      setTimeout(() => api.current.play(s), 500);
      i++;
    };
    next();
    const id = setInterval(next, 4800);
    return () => clearInterval(id);
  }, [tour, spots]);

  const pick = (id) => {
    setTour(false);
    setSelected((cur) => (cur === id ? null : id));
  };
  const go = (d) => {
    setTour(false);
    setModel(MUSEUM_CRAFT[(idx + d + MUSEUM_CRAFT.length) % MUSEUM_CRAFT.length].model);
  };
  const stepSpot = (d) => {
    const i = spots.findIndex((s) => s.id === selected);
    setSelected(spots[(i + d + spots.length) % spots.length].id);
  };

  return (
    <section id="museum" className="section museum">
      <div className="container">
        <div className="museum__head">
          <div className="reveal">
            <p className="eyebrow">Interactive experience</p>
            <h2 className="title-xl">Step Inside Our <span className="grad">3D Museum</span></h2>
            <p className="lead">Rotate, zoom and explore NASA’s spacecraft in 3D. Click the glowing points to discover every part!</p>
          </div>
          <div className="museum__cta reveal" style={{ '--d': '0.1s' }}>
            <button className={`btn ${tour ? 'is-on' : ''}`} onClick={() => setTour((t) => !t)}>
              {tour ? 'Stop Tour' : 'Start Exploring'} <span className="btn-ico"><Icon name={tour ? 'Pause' : 'Play'} size={16} /></span>
            </button>
            <button className="btn btn--ghost btn--plain" onClick={() => setTutorial(0)}>
              <Icon name="CircleHelp" size={18} /> Watch Tutorial
            </button>
          </div>
        </div>

        <div className="museum__selector reveal" role="tablist" aria-label="Choose a spacecraft">
          {MUSEUM_CRAFT.map((c) => (
            <button key={c.model} role="tab" aria-selected={c.model === craft.model} className={`chip ${c.model === craft.model ? 'is-active' : ''}`} onClick={() => { setTour(false); setModel(c.model); }}>
              {c.name}
            </button>
          ))}
        </div>

        <div className="museum__grid">
          <div className="museum__stage glass hud reveal" ref={stageRef}>
            <div className="museum__canvas" ref={canvasRef} />
            <div className="museum__dots">
              {spots.map((s, i) => (
                <button
                  key={craft.model + s.id}
                  ref={(el) => (dotsRef.current[i] = el)}
                  className={`hotspot ${selected === s.id ? 'is-active' : ''}`}
                  onClick={() => pick(s.id)}
                  aria-label={`${s.label} — learn more`}
                >
                  <span className="hotspot__dot" />
                  <span className="hotspot__label">{s.label}</span>
                </button>
              ))}
            </div>

            <div className="museum__title">
              <span>{String(idx + 1).padStart(2, '0')} / {String(MUSEUM_CRAFT.length).padStart(2, '0')}</span>
              <h3>{craft.name}</h3>
            </div>

            <div className="museum__controls">
              <button className="icon-btn" onClick={() => go(-1)} aria-label="Previous spacecraft"><Icon name="ChevronLeft" /></button>
              <span className="museum__sep" />
              <button className="icon-btn" onClick={() => api.current.zoom(0.8)} aria-label="Zoom in"><Icon name="ZoomIn" size={19} /></button>
              <button className="icon-btn" onClick={() => api.current.zoom(1.25)} aria-label="Zoom out"><Icon name="ZoomOut" size={19} /></button>
              <button className={`icon-btn ${rotating ? 'is-active' : ''}`} onClick={() => setRotating((r) => !r)} aria-label="Toggle auto-rotate" title="Auto-rotate"><Icon name="Rotate3d" size={19} /></button>
              <button className="icon-btn" onClick={() => { setSelected(null); setTour(false); api.current.reset(); }} aria-label="Reset view" title="Reset view"><Icon name="RotateCcw" size={19} /></button>
              <span className="museum__sep" />
              <button className="icon-btn" onClick={() => go(1)} aria-label="Next spacecraft"><Icon name="ChevronRight" /></button>
            </div>
            <p className="museum__drag"><Icon name="Move" size={15} /> Drag to rotate · Scroll to zoom</p>
          </div>

          <aside className="museum__panel glass reveal" style={{ '--d': '0.1s' }} aria-live="polite">
            {active ? (
              <div className="mp" key={craft.model + active.id}>
                <div className="mp__top">
                  <span className="mp__icon"><Icon name={active.icon} size={30} /></span>
                  <div>
                    <p className="mp__kicker">{craft.name}</p>
                    <h3>{active.title}</h3>
                  </div>
                </div>
                <p className="mp__text">{active.text}</p>
                <div className="mp__does">
                  <h4><Icon name="Lightbulb" size={16} /> What does it do?</h4>
                  <p>{active.does}</p>
                </div>
                <button className={`btn mp__show ${playing ? 'is-playing' : ''}`} onClick={showMe} disabled={playing}>
                  {playing ? 'Playing animation…' : 'Show Me How It Works'}
                  <span className="btn-ico"><Icon name={playing ? 'Sparkles' : 'Play'} size={16} /></span>
                </button>
                <div className="mp__nav">
                  <button className="chip" onClick={() => stepSpot(-1)}><Icon name="ChevronLeft" size={16} /> Prev part</button>
                  <button className="chip" onClick={() => setSelected(null)}>All parts</button>
                  <button className="chip" onClick={() => stepSpot(1)}>Next part <Icon name="ChevronRight" size={16} /></button>
                </div>
              </div>
            ) : (
              <div className="mp" key={craft.model}>
                <p className="mp__kicker">{craft.years}</p>
                <h3>{craft.name}</h3>
                <p className="mp__text">{craft.tagline} Choose a glowing part to explore:</p>
                <ul className="mp__list">
                  {spots.map((s) => (
                    <li key={s.id}>
                      <button onClick={() => pick(s.id)}>
                        <span className="mp__li-ico"><Icon name={s.icon} size={18} /></span>
                        <span>{s.label}</span>
                        <Icon name="ChevronRight" size={16} />
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </aside>
        </div>
      </div>

      {tutorial >= 0 && (
        <div className="modal" role="dialog" aria-modal="true" aria-label="3D Museum tutorial" onClick={(e) => e.target === e.currentTarget && setTutorial(-1)}>
          <div className="modal__box tutorial glass hud">
            <button className="icon-btn modal__close" onClick={() => setTutorial(-1)} aria-label="Close"><Icon name="X" /></button>
            <p className="eyebrow">Tutorial · step {tutorial + 1} of {TUTORIAL.length}</p>
            <div className="tutorial__step" key={tutorial}>
              <span className="tutorial__icon"><Icon name={TUTORIAL[tutorial].icon} size={46} /></span>
              <h3>{TUTORIAL[tutorial].title}</h3>
              <p>{TUTORIAL[tutorial].text}</p>
            </div>
            <div className="tutorial__dots">
              {TUTORIAL.map((_, i) => <button key={i} className={i === tutorial ? 'is-active' : ''} onClick={() => setTutorial(i)} aria-label={`Step ${i + 1}`} />)}
            </div>
            <div className="tutorial__foot">
              <button className="btn btn--ghost btn--plain" onClick={() => setTutorial((t) => Math.max(0, t - 1))} disabled={tutorial === 0}>Back</button>
              {tutorial < TUTORIAL.length - 1 ? (
                <button className="btn" onClick={() => setTutorial((t) => t + 1)}>Next <span className="btn-ico"><Icon name="ArrowRight" size={16} /></span></button>
              ) : (
                <button className="btn" onClick={() => { setTutorial(-1); setTour(true); }}>Start the Tour <span className="btn-ico"><Icon name="Rocket" size={16} /></span></button>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
