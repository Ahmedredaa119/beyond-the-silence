import { useEffect, useRef } from 'react';

// Fixed background: twinkling stars with scroll parallax, nebula glow and shooting stars.
export default function Starfield() {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext('2d');
    let w, h, dpr, stars = [], raf, shooting = null, last = 0;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const n = Math.round((w * h) / 2600);
      stars = Array.from({ length: n }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        r: Math.random() < 0.08 ? 1.2 + Math.random() * 0.9 : 0.3 + Math.random() * 0.8,
        d: 0.05 + Math.random() * 0.35,
        p: Math.random() * Math.PI * 2,
        s: 0.6 + Math.random() * 1.8,
        c: Math.random() < 0.15 ? '170,215,255' : Math.random() < 0.05 ? '255,220,180' : '235,245,255',
      }));
    };

    const draw = (t) => {
      raf = requestAnimationFrame(draw);
      if (t - last < 33) return; // ~30fps is plenty for a background
      last = t;
      const sy = window.scrollY;
      ctx.clearRect(0, 0, w, h);
      for (const s of stars) {
        const y = (((s.y - sy * s.d) % h) + h) % h;
        const a = reduce ? 0.8 : 0.45 + 0.55 * Math.abs(Math.sin(t * 0.001 * s.s + s.p));
        ctx.fillStyle = `rgba(${s.c},${a})`;
        ctx.beginPath();
        ctx.arc(s.x, y, s.r, 0, 6.283);
        ctx.fill();
        if (s.r > 1.3) {
          ctx.fillStyle = `rgba(${s.c},${a * 0.15})`;
          ctx.beginPath();
          ctx.arc(s.x, y, s.r * 4, 0, 6.283);
          ctx.fill();
        }
      }
      if (!reduce) {
        if (!shooting && Math.random() < 0.006) {
          shooting = { x: Math.random() * w * 0.8 + w * 0.2, y: Math.random() * h * 0.4, l: 0 };
        }
        if (shooting) {
          shooting.l += 18;
          const { x, y, l } = shooting;
          const g = ctx.createLinearGradient(x - l, y + l * 0.45, x - l + 120, y + l * 0.45 - 54);
          g.addColorStop(0, 'rgba(69,223,255,0)');
          g.addColorStop(1, 'rgba(220,245,255,0.9)');
          ctx.strokeStyle = g;
          ctx.lineWidth = 1.6;
          ctx.beginPath();
          ctx.moveTo(x - l, y + l * 0.45);
          ctx.lineTo(x - l + 120, y + l * 0.45 - 54);
          ctx.stroke();
          if (l > w * 0.6) shooting = null;
        }
      }
    };

    resize();
    window.addEventListener('resize', resize);
    raf = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <div className="starfield" aria-hidden="true">
      <div className="starfield__nebula" />
      <canvas ref={ref} />
    </div>
  );
}
