# Beyond the Silence

An interactive, responsive educational website (React + Three.js) about the spacecraft NASA sent into space — and what happened to them. Built for the NASA Space Apps Challenge by **Ahmed Reda**.

🌐 **Live demo:** https://beyond-the-silence.vercel.app

**Tech:** React 18 · Three.js · Vite · CSS (no UI frameworks) · fully responsive

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in /dist
```

## Project structure

```
public/images/            logo + your photos (team/ahmed-reda-profile.jpg)
src/
  App.jsx                 page layout & shared state
  components/             Navbar, Footer, Starfield, Loader, CraftViewer, CraftModal, Icon, Logo
  sections/               Hero, Journey, Explore, Museum (3D), Timeline, Discover, Quiz, About (+ Mission, Team, Credits)
  three/                  models.js (procedural 3D spacecraft), hotspots.js, SceneHost.js, textures.js, thumbnails.js
  data/                   spacecraft.js, content.js (timeline, facts, quiz, team, sources) — edit text here
  styles/                 global.css (design tokens), components.css, footer.css
```

## Personalise

- Photo: put a square image at `public/images/team/ahmed-reda-profile.jpg` (initials show until then).
- Links: edit `TEAM[0].links` in `src/data/content.js`.
- Real spacecraft photos (optional): add `image: '/images/spacecraft/xxx.jpg'` to an entry in `src/data/spacecraft.js`.

All 3D models are simplified recreations built in code — no external model files. This is an independent educational project and is not endorsed by NASA.
