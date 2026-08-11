export default function PastureScene() {
  return (
    <svg
      viewBox="0 0 1200 600"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-full"
      role="img"
      aria-label="A cow grazing on a green pasture under a morning sun"
    >
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#F7F0DE" />
          <stop offset="100%" stopColor="#EEF4E3" />
        </linearGradient>
        <linearGradient id="hillFar" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#B7D18A" />
          <stop offset="100%" stopColor="#9FC66C" />
        </linearGradient>
        <linearGradient id="hillMid" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#8FB85C" />
          <stop offset="100%" stopColor="#6B9B37" />
        </linearGradient>
        <linearGradient id="hillNear" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#5C8F3B" />
          <stop offset="100%" stopColor="#3C6B3F" />
        </linearGradient>
      </defs>

      {/* sky */}
      <rect width="1200" height="600" fill="url(#sky)" />

      {/* sun */}
      <circle cx="990" cy="120" r="70" fill="#F2C94C" opacity="0.9" />
      <circle cx="990" cy="120" r="100" fill="#F2C94C" opacity="0.25" />

      {/* drifting clouds */}
      <g opacity="0.7">
        <ellipse cx="200" cy="90" rx="60" ry="18" fill="#FEFDFA" className="animate-drift" />
        <ellipse cx="230" cy="80" rx="40" ry="14" fill="#FEFDFA" className="animate-drift" />
      </g>
      <g opacity="0.55">
        <ellipse cx="150" cy="160" rx="45" ry="14" fill="#FEFDFA" style={{ animationDelay: '-14s' }} className="animate-drift" />
      </g>

      {/* birds */}
      <g stroke="#2F5233" strokeWidth="3" fill="none" strokeLinecap="round" opacity="0.6">
        <path d="M120 60 q10 -10 20 0 q10 -10 20 0" />
        <path d="M170 90 q8 -8 16 0 q8 -8 16 0" />
      </g>

      {/* rolling hills, back to front */}
      <path d="M0 340 Q 200 280 420 330 T 900 320 T 1200 350 L1200 600 L0 600 Z" fill="url(#hillFar)" />
      <path d="M0 400 Q 250 340 500 390 T 1000 380 T 1200 400 L1200 600 L0 600 Z" fill="url(#hillMid)" />
      <path d="M0 460 Q 300 410 600 450 T 1200 440 L1200 600 L0 600 Z" fill="url(#hillNear)" />

      {/* a few grass tufts */}
      {[80, 260, 520, 760, 1020, 1140].map((x, i) => (
        <g key={i} transform={`translate(${x} ${520 + (i % 2) * 20})`} className="animate-sway" style={{ transformOrigin: `${x}px ${540}px`, animationDelay: `${i * 0.4}s` }}>
          <path d="M0 40 Q -6 20 -2 0" stroke="#274A2A" strokeWidth="3" fill="none" strokeLinecap="round" />
          <path d="M0 40 Q 0 18 0 -4" stroke="#274A2A" strokeWidth="3" fill="none" strokeLinecap="round" />
          <path d="M0 40 Q 6 20 2 0" stroke="#274A2A" strokeWidth="3" fill="none" strokeLinecap="round" />
        </g>
      ))}

      {/* small wildflowers */}
      {[150, 340, 640, 880, 1080].map((x, i) => (
        <g key={`f-${i}`} transform={`translate(${x} 500)`}>
          <circle cx="0" cy="0" r="4" fill="#F2C94C" />
          <circle cx="-6" cy="2" r="3.5" fill="#FEFDFA" />
          <circle cx="6" cy="2" r="3.5" fill="#FEFDFA" />
          <circle cx="0" cy="7" r="3.5" fill="#FEFDFA" />
        </g>
      ))}

      {/* grazing cow group, walks back and forth across the field */}
      <g className="animate-graze" style={{ transformOrigin: '520px 470px' }}>
        <g transform="translate(420 400)">
          {/* shadow */}
          <ellipse cx="90" cy="150" rx="95" ry="14" fill="#1F3D22" opacity="0.18" />

          {/* legs */}
          <rect x="40" y="110" width="14" height="45" rx="6" fill="#F7F0DE" />
          <rect x="130" y="110" width="14" height="45" rx="6" fill="#F7F0DE" />
          <rect x="55" y="112" width="14" height="43" rx="6" fill="#EDE3C9" />
          <rect x="115" y="112" width="14" height="43" rx="6" fill="#EDE3C9" />

          {/* body */}
          <ellipse cx="90" cy="95" rx="82" ry="48" fill="#FEFDFA" stroke="#2F5233" strokeWidth="3" />

          {/* patches */}
          <ellipse cx="55" cy="80" rx="20" ry="16" fill="#2F5233" opacity="0.85" />
          <ellipse cx="120" cy="105" rx="24" ry="18" fill="#2F5233" opacity="0.85" />
          <ellipse cx="90" cy="60" rx="12" ry="9" fill="#2F5233" opacity="0.85" />

          {/* tail */}
          <g className="animate-tailwag" style={{ transformOrigin: '10px 90px' }}>
            <path d="M10 90 Q -18 110 -10 140" stroke="#2F5233" strokeWidth="5" fill="none" strokeLinecap="round" />
            <circle cx="-10" cy="142" r="6" fill="#2F5233" />
          </g>

          {/* head lowered, grazing */}
          <g transform="translate(150 70)">
            <path d="M0 10 Q 30 0 45 30 Q 50 55 30 65 Q 5 70 -5 50 Q -10 25 0 10 Z" fill="#FEFDFA" stroke="#2F5233" strokeWidth="3" />
            {/* ear */}
            <ellipse cx="8" cy="8" rx="10" ry="6" fill="#F7F0DE" stroke="#2F5233" strokeWidth="2" transform="rotate(-30 8 8)" />
            {/* horn nubs */}
            <circle cx="18" cy="2" r="3" fill="#D8C7A1" />
            {/* snout patch */}
            <ellipse cx="38" cy="52" rx="16" ry="12" fill="#F5C6C6" stroke="#2F5233" strokeWidth="2" />
            <circle cx="32" cy="52" r="2" fill="#7A3E3E" />
            <circle cx="44" cy="52" r="2" fill="#7A3E3E" />
            {/* eye */}
            <circle cx="10" cy="30" r="3.5" fill="#2F5233" />
          </g>
        </g>
      </g>
    </svg>
  )
}
