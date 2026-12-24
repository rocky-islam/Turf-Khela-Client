// A drawing of each sport's court, seen from above. Also used for turfs without a photo.
const COURTS = {
  Football: {
    ground: '#14693a',
    stripe: '#1a7643',
    lines: (
      <>
        <path d="M200 20v160M30 55h50v90H30M370 55h-50v90h50M30 80h20v40H30M370 80h-20v40h20" />
        <circle cx="200" cy="100" r="28" />
        <path d="M80 86a18 18 0 0 1 0 28M320 86a18 18 0 0 0 0 28" />
      </>
    ),
  },
  Cricket: {
    ground: '#4d8a2f',
    stripe: '#569536',
    lines: (
      <>
        <ellipse cx="200" cy="100" rx="125" ry="64" strokeDasharray="8 7" />
        <rect x="140" y="86" width="120" height="28" fill="#eccb95" stroke="none" />
        <path d="M154 82v36M246 82v36" />
      </>
    ),
  },
  Badminton: {
    ground: '#0d6b69',
    stripe: '#0d6b69',
    lines: (
      <path d="M30 34h340M30 166h340M44 20v160M356 20v160M156 20v160M244 20v160M30 100h126M244 100h126M200 12v176" />
    ),
  },
};

export default function PitchArt({ sport = 'Football', className = '' }) {
  const court = COURTS[sport];
  return (
    <svg viewBox="0 0 400 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true" className={className}>
      <rect width="400" height="200" fill={court.ground} />
      {[0, 100, 200, 300].map((x) => (
        <rect key={x} x={x} width="50" height="200" fill={court.stripe} />
      ))}
      <g fill="none" stroke="#fff" strokeOpacity=".85" strokeWidth="2">
        <rect x="30" y="20" width="340" height="160" />
        {court.lines}
      </g>
    </svg>
  );
}
