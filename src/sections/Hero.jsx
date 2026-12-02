import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { SceneHost, makeStars } from '../three/SceneHost.js';
import { buildModel, earth, jupiter, moon, asteroid } from '../three/models.js';
import { useThumbnail } from '../three/thumbnails.js';
import Icon from '../components/Icon.jsx';
import './hero.css';

const FEATURES = [
  { to: 'explore', title: 'Explore the Museum', text: 'Discover spacecraft and their missions.', thumb: 'shuttle' },
  { to: 'museum', title: 'Interactive 3D', text: 'Rotate, zoom and discover!', thumb: 'lunarModule' },
  { to: 'timeline', title: 'Timeline', text: 'Journey through the space age.', thumb: null },
  { to: 'discover', title: 'Discover', text: 'Amazing facts & a space quiz.', thumb: 'astronaut' },
];

function HeroScene() {
  const ref = useRef(null);

  useEffect(() => {
    const host = new SceneHost(ref.current, { fov: 40, exposure: 1.15 });
    const { scene, camera } = host;
    camera.position.set(0, 0, 12);
    host.keyLight.position.set(8, 4, 6);

    scene.add(makeStars(1800, 140));
    const planet = earth(10);
    const astro = buildModel('astronaut');
    const voy = buildModel('voyager');
    const jup = jupiter(2.6);
    const mn = moon(0.75);
    const rocks = Array.from({ length: 7 }, (_, i) => {
      const r = asteroid(0.15 + Math.random() * 0.3, i + 1);
      r.userData.spin = new THREE.Vector3(Math.random(), Math.random(), Math.random()).multiplyScalar(0.4);
      return r;
    });
    scene.add(planet, astro, voy, jup, mn, ...rocks);

    const sun = new THREE.PointLight(0x9fd4ff, 30, 40);
    scene.add(sun);

    const base = { astro: new THREE.Vector3(), voy: new THREE.Vector3() };
    const viewAt = (z) => {
      const d = camera.position.z - z;
      const vh = 2 * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) * d;
      return { vh, vw: vh * camera.aspect };
    };

    host.onResize = (w, h) => {
      const portrait = w / h < 0.9;
      const a = viewAt(0), e = viewAt(-4), j = viewAt(-22), m = viewAt(-10);
      const s = portrait ? Math.min(0.62, a.vw / 9) : THREE.MathUtils.clamp(a.vw / 19, 0.75, 1.25);
      base.astro.set(-a.vw * (portrait ? 0.26 : 0.33), portrait ? a.vh * 0.3 : a.vh * 0.05, 0);
      astro.scale.setScalar(s * 1.1);
      base.voy.set(a.vw * (portrait ? 0.27 : 0.32), portrait ? a.vh * 0.32 : a.vh * 0.13, -1);
      voy.scale.setScalar(s * (portrait ? 0.62 : 0.68));
      planet.position.set(0, -e.vh / 2 + e.vh * (portrait ? 0.13 : 0.2) - 10, -4);
      jup.position.set(j.vw * (portrait ? 0.5 : 0.42), j.vh * (portrait ? 0.44 : 0.36), -22);
      jup.scale.setScalar(portrait ? 0.45 : 1);
      mn.scale.setScalar(portrait ? 0.6 : 1);
      mn.position.set(-m.vw * 0.44, m.vh * 0.4, -10);
      sun.position.set(a.vw * 0.2, a.vh * 0.6, 4);
      rocks.forEach((r, i) => {
        const side = i % 2 ? 1 : -1;
        r.position.set(side * a.vw * (0.38 + (i % 3) * 0.05), -a.vh * 0.05 + (i - 3) * a.vh * 0.08, -2 - i * 0.6);
      });
    };
    host.onResize(host.width, host.height);

    const pointer = { x: 0, y: 0 };
    const onMove = (e) => {
      pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener('pointermove', onMove, { passive: true });

    astro.rotation.set(0.15, 0.55, 0.1);
    voy.rotation.set(0.25, -0.75, 0.15);

    host.onFrame((dt, t) => {
      camera.position.x += (pointer.x * 0.7 - camera.position.x) * 0.04;
      camera.position.y += (-pointer.y * 0.45 - camera.position.y) * 0.04;
      camera.lookAt(0, 0, 0);
      astro.position.copy(base.astro).add(new THREE.Vector3(0, Math.sin(t * 0.8) * 0.18, 0));
      astro.rotation.z = 0.1 + Math.sin(t * 0.5) * 0.06;
      astro.rotation.y = 0.55 + Math.sin(t * 0.3) * 0.12;
      voy.position.copy(base.voy).add(new THREE.Vector3(0, Math.cos(t * 0.6) * 0.14, 0));
      voy.rotation.y = -1.3 + Math.sin(t * 0.25) * 0.2;
      voy.rotation.z += dt * 0.05;
      planet.rotation.y += dt * 0.02;
      planet.userData.clouds.rotation.y += dt * 0.008;
      jup.rotation.y += dt * 0.05;
      mn.rotation.y += dt * 0.03;
      rocks.forEach((r) => {
        r.rotation.x += r.userData.spin.x * dt;
        r.rotation.y += r.userData.spin.y * dt;
      });
    });

    return () => {
      window.removeEventListener('pointermove', onMove);
      host.dispose();
    };
  }, []);

  return <div className="hero__scene" ref={ref} aria-hidden="true" />;
}

function FeatureCard({ f, i }) {
  const img = useThumbnail(f.thumb);
  return (
    <a href={`#${f.to}`} className="feature glass spot reveal" style={{ '--d': `${0.15 + i * 0.1}s` }}>
      <div className="feature__art">
        {f.thumb ? (
          img ? <img src={img} alt="" /> : <span className="feature__ph" />
        ) : (
          <div className="mini-orbit">
            <span /><span /><span />
          </div>
        )}
      </div>
      <div className="feature__body">
        <h3>{f.title}</h3>
        <p>{f.text}</p>
      </div>
      <span className="round-arrow"><Icon name="ArrowRight" size={18} /></span>
    </a>
  );
}

export default function Hero() {
  const years = new Date().getFullYear() - 1977;
  return (
    <section id="home" className="hero">
      <HeroScene />
      <div className="hero__vignette" />

      <div className="hero__info glass hud">
        <span className="hero__info-dot" />
        <div>
          <strong>Voyager 1</strong>
          <p>Still exploring after {years}+ years — now in interstellar space!</p>
        </div>
        <Icon name="Info" size={16} />
      </div>

      <div className="hero__content container">
        <p className="hero__label">
          <span />NASA SPACE APPS CHALLENGE<span />
        </p>
        <h1 className="hero__title">
          <span className="hero__orbit" aria-hidden="true" />
          <span className="t1">BEYOND</span>
          <span className="t2">THE SILENCE</span>
        </h1>
        <p className="hero__desc">
          Explore the amazing spacecraft that <b>NASA</b> sent into <b className="c">space</b>… and discover what happened to them!
        </p>
        <div className="hero__actions">
          <a href="#explore" className="btn">
            Start Exploring <span className="btn-ico"><Icon name="ArrowRight" size={17} /></span>
          </a>
          <a href="#museum" className="btn btn--ghost">
            Enter 3D Museum <span className="btn-ico"><Icon name="Rotate3d" size={17} /></span>
          </a>
        </div>
        <a href="#journey" className="hero__scroll" aria-label="Scroll down">
          <span className="mouse"><span /></span>
          Scroll Down
        </a>
      </div>

      <div className="hero__features container">
        {FEATURES.map((f, i) => (
          <FeatureCard key={f.to} f={f} i={i} />
        ))}
      </div>
    </section>
  );
}
