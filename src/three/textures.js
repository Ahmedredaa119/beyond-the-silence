import * as THREE from 'three';

// Procedural textures drawn on <canvas> — no image files needed.

const cache = new Map();
const memo = (key, fn) => {
  if (!cache.has(key)) cache.set(key, fn());
  return cache.get(key);
};

const makeCanvas = (w, h) => {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return c;
};

const toTexture = (canvas, { srgb = true, repeat } = {}) => {
  const t = new THREE.CanvasTexture(canvas);
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  if (repeat) {
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.repeat.set(repeat[0], repeat[1]);
  }
  return t;
};

// ---------- tiny 3D value noise (seamless on a sphere) ----------
const hash = (x, y, z) => {
  let h = x * 374761393 + y * 668265263 + z * 2147483647;
  h = (h ^ (h >> 13)) * 1274126177;
  return ((h ^ (h >> 16)) & 0xffff) / 0xffff;
};
const smooth = (t) => t * t * (3 - 2 * t);
const lerp = (a, b, t) => a + (b - a) * t;
const noise3 = (x, y, z) => {
  const xi = Math.floor(x), yi = Math.floor(y), zi = Math.floor(z);
  const xf = smooth(x - xi), yf = smooth(y - yi), zf = smooth(z - zi);
  const c = (dx, dy, dz) => hash(xi + dx, yi + dy, zi + dz);
  return lerp(
    lerp(lerp(c(0, 0, 0), c(1, 0, 0), xf), lerp(c(0, 1, 0), c(1, 1, 0), xf), yf),
    lerp(lerp(c(0, 0, 1), c(1, 0, 1), xf), lerp(c(0, 1, 1), c(1, 1, 1), xf), yf),
    zf
  );
};
const fbm = (x, y, z, oct = 5) => {
  let v = 0, a = 0.5, f = 1;
  for (let i = 0; i < oct; i++) {
    v += a * noise3(x * f, y * f, z * f);
    f *= 2.03;
    a *= 0.5;
  }
  return v;
};

const sphereField = (w, h, fn) => {
  const c = makeCanvas(w, h);
  const ctx = c.getContext('2d');
  const img = ctx.createImageData(w, h);
  for (let j = 0; j < h; j++) {
    const lat = (j / h) * Math.PI;
    const sy = Math.cos(lat);
    const r = Math.sin(lat);
    for (let i = 0; i < w; i++) {
      const lon = (i / w) * Math.PI * 2;
      const x = r * Math.cos(lon), z = r * Math.sin(lon);
      const [R, G, B, A = 255] = fn(x, sy, z, j / h);
      const k = (j * w + i) * 4;
      img.data[k] = R;
      img.data[k + 1] = G;
      img.data[k + 2] = B;
      img.data[k + 3] = A;
    }
  }
  ctx.putImageData(img, 0, 0);
  return c;
};

export const earthTexture = () =>
  memo('earth', () => {
    const c = sphereField(1024, 512, (x, y, z, v) => {
      const n = fbm(x * 1.6 + 3, y * 1.6, z * 1.6, 5);
      const polar = Math.abs(v - 0.5) * 2;
      if (polar > 0.86) return [235, 242, 250];
      if (n > 0.52) {
        const t = (n - 0.52) * 4;
        const dry = fbm(x * 4, y * 4, z * 4, 3);
        const g = dry > 0.55 ? [150, 125, 82] : [46, 98, 58];
        return [g[0] + t * 50, g[1] + t * 40, g[2] + t * 20];
      }
      const d = n / 0.52;
      return [8 + d * 18, 40 + d * 60, 98 + d * 80];
    });
    return toTexture(c);
  });

export const cloudTexture = () =>
  memo('clouds', () => {
    const c = sphereField(1024, 512, (x, y, z) => {
      const n = fbm(x * 3 + 10, y * 3, z * 3, 5);
      const a = Math.max(0, (n - 0.5) * 3.2) * 255;
      return [255, 255, 255, Math.min(220, a)];
    });
    return toTexture(c);
  });

export const moonTexture = () =>
  memo('moon', () => {
    const c = sphereField(512, 256, (x, y, z) => {
      const n = fbm(x * 3, y * 3, z * 3, 5);
      const m = fbm(x * 1.2 + 5, y * 1.2, z * 1.2, 3);
      const base = 120 + n * 90 - (m > 0.55 ? 45 : 0);
      return [base, base, base * 1.02];
    });
    return toTexture(c);
  });

export const bandTexture = (key, palette, turbulence = 0.15) =>
  memo(`band-${key}`, () => {
    const c = sphereField(512, 256, (x, y, z) => {
      const n = fbm(x * 2, y * 2, z * 2, 4);
      const band = (y + 1) / 2 + (n - 0.5) * turbulence;
      const idx = Math.abs(Math.floor(band * palette.length * 2.3)) % palette.length;
      const col = palette[idx];
      const shade = 0.85 + n * 0.3;
      return [col[0] * shade, col[1] * shade, col[2] * shade];
    });
    return toTexture(c);
  });

export const ringTexture = () =>
  memo('ring', () => {
    const c = makeCanvas(512, 8);
    const ctx = c.getContext('2d');
    for (let i = 0; i < 512; i++) {
      const t = i / 512;
      const gap = t > 0.62 && t < 0.67 ? 0.05 : 1;
      const a = (0.35 + 0.6 * Math.abs(Math.sin(t * 40) * Math.sin(t * 7))) * gap * (t < 0.05 ? t * 20 : 1);
      const v = 190 + Math.sin(t * 25) * 40;
      ctx.fillStyle = `rgba(${v},${v * 0.9},${v * 0.75},${a})`;
      ctx.fillRect(i, 0, 1, 8);
    }
    return toTexture(c);
  });

export const solarTexture = () =>
  memo('solar', () => {
    const c = makeCanvas(256, 256);
    const ctx = c.getContext('2d');
    const g = ctx.createLinearGradient(0, 0, 256, 256);
    g.addColorStop(0, '#0b2a6b');
    g.addColorStop(1, '#123b8f');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 256, 256);
    ctx.strokeStyle = 'rgba(160,200,255,0.55)';
    ctx.lineWidth = 2;
    for (let i = 0; i <= 256; i += 32) {
      ctx.beginPath();
      ctx.moveTo(i, 0);
      ctx.lineTo(i, 256);
      ctx.moveTo(0, i);
      ctx.lineTo(256, i);
      ctx.stroke();
    }
    return toTexture(c, { repeat: [3, 2] });
  });

export const foilTexture = () =>
  memo('foil', () => {
    const c = makeCanvas(256, 256);
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#808080';
    ctx.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 260; i++) {
      const v = 90 + Math.random() * 120;
      ctx.fillStyle = `rgba(${v},${v},${v},0.5)`;
      ctx.beginPath();
      const x = Math.random() * 256, y = Math.random() * 256;
      ctx.moveTo(x, y);
      for (let k = 0; k < 4; k++) ctx.lineTo(x + (Math.random() - 0.5) * 60, y + (Math.random() - 0.5) * 60);
      ctx.fill();
    }
    return toTexture(c, { srgb: false, repeat: [2, 2] });
  });

export const glowSprite = () =>
  memo('glow', () => {
    const c = makeCanvas(128, 128);
    const ctx = c.getContext('2d');
    const g = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
    g.addColorStop(0, 'rgba(255,255,255,1)');
    g.addColorStop(0.25, 'rgba(255,255,255,0.65)');
    g.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 128, 128);
    return toTexture(c);
  });
