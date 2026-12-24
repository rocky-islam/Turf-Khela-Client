// Turfs without a photo get a drawing of their pitch, seen from above.
const LINES = {
  Football: (
    <>
      <path d="M200 20v160" />
      <circle cx="200" cy="100" r="28" />
      <path d="M30 60h45v80H30M370 60h-45v80h45" />
    </>
  ),
  Cricket: (
    <>
      <ellipse cx="200" cy="100" rx="120" ry="62" strokeDasharray="8 7" />
      <rect x="150" y="88" width="100" height="24" />
      <path d="M162 88v24M238 88v24" />
    </>
  ),
  Badminton: (
    <>
      <path d="M200 20v160M30 38h340M30 162h340M150 20v160M250 20v160M30 100h120M250 100h120" />
    </>
  ),
};

export default function PitchArt({ sport = 'Football', className = '' }) {
  return (
    <svg viewBox="0 0 400 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true" className={className}>
      <rect width="400" height="200" fill="#1b7048" />
      {[0, 100, 200, 300].map((x) => (
        <rect key={x} x={x} width="50" height="200" fill="#1f7c50" />
      ))}
      <g fill="none" stroke="#fff" strokeOpacity=".8" strokeWidth="2">
        <rect x="30" y="20" width="340" height="160" />
        {LINES[sport]}
      </g>
    </svg>
  );
}
