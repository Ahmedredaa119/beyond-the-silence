// Original project emblem (a planet with an orbit) — not the NASA insignia.
export default function Logo({ size = 40 }) {
  return (
    <svg className="logo" width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
      <defs>
        <radialGradient id="lg-planet" cx="38%" cy="32%" r="72%">
          <stop offset="0" stopColor="#45DFFF" />
          <stop offset=".45" stopColor="#087BFF" />
          <stop offset="1" stopColor="#031a44" />
        </radialGradient>
      </defs>
      <circle cx="32" cy="32" r="22" fill="url(#lg-planet)" />
      <g className="logo__orbit">
        <ellipse cx="32" cy="32" rx="30" ry="10" fill="none" stroke="#F5F9FF" strokeWidth="2.4" transform="rotate(-24 32 32)" />
        <circle cx="54" cy="21" r="3.2" fill="#F5F9FF" />
      </g>
      <path d="M22 26l2 4 4 1-4 1-2 4-2-4-4-1 4-1z" fill="#F5F9FF" />
    </svg>
  );
}
