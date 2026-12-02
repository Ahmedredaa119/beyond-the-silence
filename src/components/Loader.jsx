import { useEffect, useState } from 'react';
import Logo from './Logo.jsx';

// Short launch countdown shown while fonts and 3D scenes warm up.
export default function Loader() {
  const [count, setCount] = useState(3);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    const t = setInterval(() => setCount((c) => Math.max(0, c - 1)), 420);
    const done = setTimeout(() => setGone(true), 1500);
    return () => {
      clearInterval(t);
      clearTimeout(done);
    };
  }, []);

  return (
    <div className={`loader ${gone ? 'is-gone' : ''}`} aria-hidden={gone}>
      <div className="loader__ring">
        <Logo size={72} />
      </div>
      <p className="loader__count">{count > 0 ? `T-${count}` : 'LIFT OFF'}</p>
      <p className="loader__label">Preparing your journey beyond the silence…</p>
    </div>
  );
}
