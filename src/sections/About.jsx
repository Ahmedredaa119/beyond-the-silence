import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { SceneHost, makeStars } from '../three/SceneHost.js';
import { buildModel, earth } from '../three/models.js';
import { glowSprite } from '../three/textures.js';
import { TEAM, SOURCES } from '../data/content.js';
import Icon from '../components/Icon.jsx';
import './about.css';

// Space Shuttle launch with animated exhaust.
function LaunchScene() {
  const ref = useRef(null);
  useEffect(() => {
    const host = new SceneHost(ref.current, { fov: 34 });
    const { scene, camera } = host;
    camera.position.set(0, 0, 13);
    scene.add(makeStars(600, 80));
    const stack = buildModel('shuttleStack');
    stack.rotation.set(0, -0.5, -0.32);
    scene.add(stack);
    const planet = earth(7);
    planet.position.set(4, -9.5, -6);
    scene.add(planet);

    const origins = stack.children[0].userData.flameOrigins.map((p) => new THREE.Vector3(...p));
    const parts = Array.from({ length: 120 }, (_, i) => {
      const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowSprite(), color: i % 4 === 0 ? 0xfff2c0 : 0xff8a2a, blending: THREE.AdditiveBlending, transparent: true, depthWrite: false }));
      sp.userData = { o: origins[i % origins.length], t: Math.random(), drift: new THREE.Vector3((Math.random() - 0.5) * 0.8, 0, (Math.random() - 0.5) * 0.8) };
      scene.add(sp);
      return sp;
    });
    const glow = new THREE.PointLight(0xff9a40, 40, 12);
    scene.add(glow);
    const local = new THREE.Vector3();

    host.onFrame((dt, t) => {
      stack.position.y = Math.sin(t * 0.7) * 0.15 + 0.6;
      stack.position.x = Math.sin(t * 0.5) * 0.05 - 0.3;
      stack.updateMatrixWorld();
      planet.rotation.y += dt * 0.03;
      parts.forEach((p) => {
        const u = p.userData;
        u.t += dt * 1.6;
        if (u.t > 1) u.t -= 1;
        local.copy(u.o).add(new THREE.Vector3(u.drift.x * u.t, -u.t * 3.2, u.drift.z * u.t));
        p.position.copy(stack.localToWorld(local.clone()));
        const s = 0.35 + u.t * 1.4;
        p.scale.set(s, s, s);
        p.material.opacity = (1 - u.t) * 0.85;
      });
      glow.position.copy(stack.localToWorld(new THREE.Vector3(0, -3, 0.4)));
      glow.intensity = 35 + Math.sin(t * 30) * 8;
    });
    return () => host.dispose();
  }, []);
  return <div className="launch" ref={ref} aria-hidden="true" />;
}

const FEATURES = [
  { icon: 'Rocket', title: 'Learn About Missions', text: 'Real stories of the spacecraft NASA sent into space.' },
  { icon: 'Brain', title: 'Discover Amazing Facts', text: 'Science explained simply — no long boring texts.' },
  { icon: 'Star', title: 'Be a Space Explorer', text: 'Play, explore in 3D and earn your explorer badge.' },
];

const GOALS = [
  { icon: 'GraduationCap', title: 'Learning', text: 'Turn real NASA science into short, clear stories that kids can understand and remember.' },
  { icon: 'Telescope', title: 'Discovery', text: 'Let curious minds explore spacecraft hands-on — rotate, zoom and click to discover how they work.' },
  { icon: 'Heart', title: 'Curiosity for everyone', text: 'Free, accessible and works on any phone, tablet or computer — space belongs to all of us.' },
];

function TeamCard({ m }) {
  const [photo, setPhoto] = useState(true);
  const initials = m.name.split(' ').map((w) => w[0]).join('');
  return (
    <article className="team-card glass hud spot reveal">
      <div className="team-card__photo">
        <span className="team-card__ring" />
        {photo ? <img src={m.photo} alt={m.name} onError={() => setPhoto(false)} /> : <span className="team-card__initials">{initials}</span>}
      </div>
      <div className="team-card__body">
        <p className="eyebrow">Designed & built by</p>
        <h3>{m.name}</h3>
        <p className="team-card__role">{m.role}</p>
        <p className="team-card__tag">{m.tagline}</p>
        <div className="team-card__links">
          <a className="icon-btn" href={m.links.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Icon name="Github" size={19} /></a>
          <a className="icon-btn" href={m.links.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Icon name="Linkedin" size={18} /></a>
          <a className="icon-btn" href={m.links.email} aria-label="Email" title={m.emailText}><Icon name="Mail" size={18} /></a>
          <a className="icon-btn icon-btn--wa" href={m.links.whatsapp} target="_blank" rel="noreferrer" aria-label="WhatsApp"><Icon name="Whatsapp" size={18} /></a>
        </div>
        <a className="team-card__email" href={m.links.email}><Icon name="Mail" size={15} /> {m.emailText}</a>
        <ul className="team-card__skills">
          {['React.js', 'JavaScript', 'Three.js', 'UI/UX Design', 'Responsive Web'].map((s) => <li key={s}>{s}</li>)}
        </ul>
      </div>
    </article>
  );
}

export default function About() {
  return (
    <>
      <section id="about" className="section about">
        <div className="container about__grid">
          <div className="about__text">
            <p className="eyebrow reveal">About our project</p>
            <h2 className="title-xl reveal">A Journey Through <span className="grad">Space History</span></h2>
            <p className="lead reveal">
              <b>Beyond the Silence</b> is an educational platform that brings NASA’s spacecraft to life. Many spacecraft finished their missions long ago — some retired to museums, some still drift silently through space, and some are still sending messages home. We tell their stories.
            </p>
            <p className="lead reveal">Our goal is to inspire curiosity and make space exploration fun and accessible for everyone, especially kids.</p>
            <div className="about__features">
              {FEATURES.map((f, i) => (
                <div className="about__feature glass spot reveal" key={f.title} style={{ '--d': `${i * 0.1}s` }}>
                  <span className="about__ico"><Icon name={f.icon} size={24} /></span>
                  <h3>{f.title}</h3>
                  <p>{f.text}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="about__visual reveal">
            <div className="about__frame">
              <LaunchScene />
            </div>
          </div>
        </div>
      </section>

      <section id="mission" className="section mission">
        <div className="container">
          <div className="mission__banner glass hud reveal">
            <div className="mission__target" aria-hidden="true">
              <span /><span /><span />
              <Icon name="Target" size={44} />
            </div>
            <div>
              <p className="eyebrow">Our mission</p>
              <h2 className="title-xl">Our <span className="grad">Mission</span></h2>
              <p className="lead">To educate, inspire, and empower the next generation through the stories of NASA’s space missions.</p>
            </div>
            <a href="#explore" className="btn">Start Learning <span className="btn-ico"><Icon name="ArrowRight" size={16} /></span></a>
          </div>
          <div className="mission__goals">
            {GOALS.map((g, i) => (
              <div className="goal glass spot reveal" key={g.title} style={{ '--d': `${i * 0.12}s` }}>
                <span className="goal__num">0{i + 1}</span>
                <span className="about__ico"><Icon name={g.icon} size={26} /></span>
                <h3>{g.title}</h3>
                <p>{g.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="team" className="section team">
        <div className="container">
          <div className="section-head section-head--center reveal">
            <p className="eyebrow">Get in touch</p>
            <h2 className="title-xl">Meet the <span className="grad">Creator</span></h2>
            <p className="lead">The person behind Beyond the Silence.</p>
          </div>
          <div className="team__grid">
            {TEAM.map((m) => <TeamCard key={m.name} m={m} />)}
          </div>

          <div className="credits glass reveal">
            <div className="credits__head">
              <Icon name="Award" size={26} />
              <div>
                <h3>NASA Space Apps Challenge</h3>
                <p>Beyond the Silence was created as a project for the NASA International Space Apps Challenge. It is an independent educational project and is not endorsed by or officially affiliated with NASA.</p>
              </div>
            </div>
            <div className="credits__sources">
              <h4>Data sources</h4>
              <ul>
                {SOURCES.map((s) => (
                  <li key={s.url}><a href={s.url} target="_blank" rel="noreferrer">{s.label} <Icon name="ExternalLink" size={14} /></a></li>
                ))}
              </ul>
              <p className="credits__note">All 3D models on this site are simplified artistic recreations built with Three.js for learning purposes.</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
