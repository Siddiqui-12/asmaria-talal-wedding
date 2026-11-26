export function FloralCorner({ className = '', flip = false }) {
  return (
    <svg
      className={className}
      viewBox="0 0 220 220"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      style={flip ? { transform: 'scaleX(-1)' } : undefined}
    >
      {/* Delicate gold stem arcs */}
      <path
        d="M16 198C34 146 66 104 114 68C144 46 172 34 202 26"
        stroke="#B28C48"
        strokeWidth="1.2"
        strokeLinecap="round"
        opacity="0.74"
      />
      <path
        d="M34 196C48 160 72 132 108 106"
        stroke="#C7A666"
        strokeWidth="0.95"
        strokeLinecap="round"
        opacity="0.62"
      />
      <path
        d="M66 112C54 88 48 64 52 38"
        stroke="#B28C48"
        strokeWidth="0.9"
        strokeLinecap="round"
        opacity="0.6"
      />

      {/* Olive / eucalyptus leaves */}
      <path
        d="M78 96C66 84 68 68 80 62C88 74 88 88 78 96Z"
        fill="#E3D2B6"
        stroke="#B28C48"
        strokeWidth="0.85"
      />
      <path
        d="M104 74C98 58 104 44 118 42C122 56 116 70 104 74Z"
        fill="#EEE2CC"
        stroke="#B28C48"
        strokeWidth="0.85"
      />
      <path
        d="M126 62C136 48 152 46 164 54C154 66 138 68 126 62Z"
        fill="#E3D2B6"
        stroke="#B28C48"
        strokeWidth="0.85"
      />
      <path
        d="M52 134C36 126 30 112 36 98C48 106 54 120 52 134Z"
        fill="#EEE2CC"
        stroke="#B28C48"
        strokeWidth="0.85"
      />
      <path
        d="M84 126C98 118 114 122 122 132C108 140 94 138 84 126Z"
        fill="#E3D2B6"
        stroke="#B28C48"
        strokeWidth="0.8"
      />
      <path
        d="M156 40C166 28 182 28 192 36C180 46 166 46 156 40Z"
        fill="#EEE2CC"
        stroke="#B28C48"
        strokeWidth="0.8"
      />

      {/* Primary champagne rose bloom */}
      <g transform="translate(46 56)">
        <circle cx="0" cy="0" r="22" fill="#FCF8EF" stroke="#B28C48" strokeWidth="1" />
        <path
          d="M-14 -4C-14 -14 -2 -18 8 -14C16 -10 18 2 12 10C6 18 -8 18 -14 10C-18 4 -16 -2 -14 -4Z"
          fill="#EEE2CC"
          stroke="#B28C48"
          strokeWidth="0.9"
        />
        <path
          d="M-8 -2C-8 -9 0 -11 6 -7C11 -3 10 6 4 9C-2 12 -9 7 -8 -2Z"
          fill="#F6EFE1"
          stroke="#B28C48"
          strokeWidth="0.85"
        />
        <path
          d="M-3 -1C-2 -5 4 -5 5 -1C6 3 1 6 -2 3C-4 1 -4 0 -3 -1Z"
          fill="#E3D2B6"
          stroke="#85652A"
          strokeWidth="0.8"
        />
      </g>

      {/* Secondary jasmine / ivory blossom */}
      <g transform="translate(106 106)">
        <ellipse cx="0" cy="-10" rx="5.5" ry="9" fill="#FFFDF8" stroke="#B28C48" strokeWidth="0.8" />
        <ellipse cx="9.5" cy="-3" rx="9" ry="5.5" fill="#FFFDF8" stroke="#B28C48" strokeWidth="0.8" />
        <ellipse cx="6" cy="8" rx="6" ry="8.5" transform="rotate(-25 6 8)" fill="#FFFDF8" stroke="#B28C48" strokeWidth="0.8" />
        <ellipse cx="-6" cy="8" rx="6" ry="8.5" transform="rotate(25 -6 8)" fill="#FFFDF8" stroke="#B28C48" strokeWidth="0.8" />
        <ellipse cx="-9.5" cy="-3" rx="9" ry="5.5" fill="#FFFDF8" stroke="#B28C48" strokeWidth="0.8" />
        <circle cx="0" cy="0" r="3.5" fill="#D6B87B" />
      </g>

      {/* Small buds & gold berries */}
      <circle cx="136" cy="40" r="3" fill="#D6B87B" opacity="0.85" />
      <circle cx="146" cy="34" r="2" fill="#B28C48" opacity="0.7" />
      <circle cx="32" cy="82" r="2.6" fill="#D6B87B" opacity="0.8" />
      <circle cx="62" cy="148" r="2.2" fill="#B28C48" opacity="0.65" />
    </svg>
  );
}

export function IslamicMedallion({ className = '' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 80 80"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <rect
        x="18"
        y="18"
        width="44"
        height="44"
        rx="2"
        stroke="#B28C48"
        strokeWidth="1.1"
        opacity="0.85"
      />
      <rect
        x="18"
        y="18"
        width="44"
        height="44"
        rx="2"
        transform="rotate(45 40 40)"
        stroke="#B28C48"
        strokeWidth="1.1"
        opacity="0.85"
      />
      <circle cx="40" cy="40" r="14" fill="#FCF8EF" stroke="#B28C48" strokeWidth="1" />
      <circle cx="40" cy="40" r="6" fill="#EEE2CC" stroke="#B28C48" strokeWidth="0.9" />
      <circle cx="40" cy="40" r="2.2" fill="#B28C48" />
    </svg>
  );
}

export function FiligreeDivider({ className = '' }) {
  return (
    <div className={`filigree-divider ${className}`} aria-hidden="true">
      <span className="filigree-line" />
      <svg
        width="42"
        height="20"
        viewBox="0 0 42 20"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M21 2L25.5 10L21 18L16.5 10L21 2Z"
          fill="#EEE2CC"
          stroke="#B28C48"
          strokeWidth="1"
        />
        <path
          d="M3 10C7.5 6.2 12 6.2 16.5 10C12 13.8 7.5 13.8 3 10Z"
          stroke="#B28C48"
          strokeWidth="0.9"
        />
        <path
          d="M39 10C34.5 6.2 30 6.2 25.5 10C30 13.8 34.5 13.8 39 10Z"
          stroke="#B28C48"
          strokeWidth="0.9"
        />
        <circle cx="21" cy="10" r="1.8" fill="#B28C48" />
      </svg>
      <span className="filigree-line" />
    </div>
  );
}

export function MihrabArchBorder({ className = '' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 420 580"
      fill="none"
      preserveAspectRatio="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* Outer scalloped Islamic Mihrab arch with animated stroke draw */}
      <path
        className="arch-path-outer"
        d="M16 564V212C16 124 88 58 210 16C332 58 404 124 404 212V564H16Z"
        stroke="url(#goldArchGrad)"
        strokeWidth="1.25"
        pathLength="1"
      />
      {/* Inner delicate hairline arch */}
      <path
        className="arch-path-inner"
        d="M28 552V216C28 136 96 74 210 32C324 74 392 136 392 216V552H28Z"
        stroke="url(#goldArchGrad)"
        strokeWidth="0.75"
        strokeDasharray="3 3"
        opacity="0.8"
      />
      {/* Apex ornament dot */}
      <circle className="arch-apex-gem" cx="210" cy="16" r="3.5" fill="#B28C48" />
      <defs>
        <linearGradient id="goldArchGrad" x1="210" y1="16" x2="210" y2="564" gradientUnits="userSpaceOnUse">
          <stop stopColor="#D6B87B" />
          <stop offset="0.5" stopColor="#B28C48" />
          <stop offset="1" stopColor="#D6B87B" />
        </linearGradient>
      </defs>
    </svg>
  );
}
