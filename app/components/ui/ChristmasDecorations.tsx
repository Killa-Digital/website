import type { CSSProperties } from 'react';

type Snowflake = {
  id: number;
  left: string;
  size: number;
  duration: string;
  delay: string;
  drift: string;
  opacity: number;
  variant: 'crystal' | 'filigree' | 'dot';
};

const SNOWFLAKES: readonly Snowflake[] = [
  {
    id: 1,
    left: '4%',
    size: 18,
    duration: '14s',
    delay: '-2s',
    drift: '18px',
    opacity: 0.72,
    variant: 'crystal',
  },
  {
    id: 2,
    left: '10%',
    size: 6,
    duration: '10.5s',
    delay: '-6s',
    drift: '-14px',
    opacity: 0.48,
    variant: 'dot',
  },
  {
    id: 3,
    left: '17%',
    size: 16,
    duration: '15.5s',
    delay: '-4s',
    drift: '20px',
    opacity: 0.65,
    variant: 'filigree',
  },
  {
    id: 4,
    left: '24%',
    size: 5,
    duration: '9.5s',
    delay: '-1.5s',
    drift: '-12px',
    opacity: 0.42,
    variant: 'dot',
  },
  {
    id: 5,
    left: '31%',
    size: 15,
    duration: '13s',
    delay: '-8s',
    drift: '16px',
    opacity: 0.6,
    variant: 'crystal',
  },
  {
    id: 6,
    left: '39%',
    size: 7,
    duration: '11.5s',
    delay: '-3s',
    drift: '-18px',
    opacity: 0.5,
    variant: 'dot',
  },
  {
    id: 7,
    left: '47%',
    size: 17,
    duration: '14.5s',
    delay: '-9s',
    drift: '14px',
    opacity: 0.68,
    variant: 'filigree',
  },
  {
    id: 8,
    left: '55%',
    size: 5,
    duration: '10s',
    delay: '-5s',
    drift: '-15px',
    opacity: 0.44,
    variant: 'dot',
  },
  {
    id: 9,
    left: '62%',
    size: 16,
    duration: '13.5s',
    delay: '-7s',
    drift: '19px',
    opacity: 0.62,
    variant: 'crystal',
  },
  {
    id: 10,
    left: '70%',
    size: 6,
    duration: '11s',
    delay: '-2.5s',
    drift: '-16px',
    opacity: 0.48,
    variant: 'dot',
  },
  {
    id: 11,
    left: '78%',
    size: 18,
    duration: '15s',
    delay: '-10s',
    drift: '15px',
    opacity: 0.72,
    variant: 'filigree',
  },
  {
    id: 12,
    left: '85%',
    size: 5,
    duration: '9.5s',
    delay: '-4.5s',
    drift: '-12px',
    opacity: 0.45,
    variant: 'dot',
  },
  {
    id: 13,
    left: '93%',
    size: 15,
    duration: '13.5s',
    delay: '-6.5s',
    drift: '17px',
    opacity: 0.65,
    variant: 'crystal',
  },
  {
    id: 14,
    left: '14%',
    size: 5,
    duration: '12s',
    delay: '-9.5s',
    drift: '12px',
    opacity: 0.4,
    variant: 'dot',
  },
  {
    id: 15,
    left: '43%',
    size: 6,
    duration: '10.5s',
    delay: '-1.8s',
    drift: '-14px',
    opacity: 0.46,
    variant: 'dot',
  },
  {
    id: 16,
    left: '66%',
    size: 14,
    duration: '13.5s',
    delay: '-8.5s',
    drift: '16px',
    opacity: 0.58,
    variant: 'crystal',
  },
  {
    id: 17,
    left: '89%',
    size: 6,
    duration: '11.5s',
    delay: '-3.5s',
    drift: '-15px',
    opacity: 0.48,
    variant: 'dot',
  },
  {
    id: 18,
    left: '27%',
    size: 13,
    duration: '14s',
    delay: '-5.5s',
    drift: '15px',
    opacity: 0.52,
    variant: 'filigree',
  },
];

const GARLAND_LIGHTS = [
  { x: 180, y: 80, color: '#FDE047', delay: '0s' },
  { x: 290, y: 89, color: '#FCA5A5', delay: '-0.8s' },
  { x: 400, y: 94, color: '#86EFAC', delay: '-1.6s' },
  { x: 510, y: 96, color: '#FDE047', delay: '-0.4s' },
  { x: 600, y: 97, color: '#BAE6FD', delay: '-1.2s' },
  { x: 690, y: 96, color: '#FCA5A5', delay: '-2s' },
  { x: 800, y: 94, color: '#FDE047', delay: '-0.6s' },
  { x: 910, y: 89, color: '#86EFAC', delay: '-1.4s' },
  { x: 1020, y: 80, color: '#FDE047', delay: '-1s' },
] as const;

const CSS = `
  @keyframes kd-snow-fall {
    0% {
      transform: translate3d(0, -32px, 0) rotate(0deg);
    }
    50% {
      transform: translate3d(var(--drift, 16px), 52dvh, 0) rotate(180deg);
    }
    100% {
      transform: translate3d(0, calc(100dvh + 32px), 0) rotate(360deg);
    }
  }

  @keyframes kd-ornament-sway {
    0%, 100% {
      transform: rotate(-3.2deg);
    }
    50% {
      transform: rotate(3.2deg);
    }
  }

  @keyframes kd-twinkle {
    0%, 100% {
      opacity: 0.45;
      transform: scale(0.9);
    }
    50% {
      opacity: 1;
      transform: scale(1.15);
    }
  }

  .kd-snowflake {
    animation-name: kd-snow-fall;
    animation-timing-function: linear;
    animation-iteration-count: infinite;
    will-change: transform;
  }

  .kd-ornament {
    animation: kd-ornament-sway 5.4s ease-in-out infinite;
  }

  .kd-ornament-delayed {
    animation: kd-ornament-sway 6.4s ease-in-out -2.2s infinite;
  }

  .kd-twinkle {
    transform-box: fill-box;
    transform-origin: center;
    animation: kd-twinkle 3.2s ease-in-out infinite;
  }

  @media (max-width: 639px) {
    .kd-snowflake:nth-child(n + 11) {
      display: none;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .kd-snowflake,
    .kd-ornament,
    .kd-ornament-delayed,
    .kd-twinkle {
      animation: none !important;
    }
  }
`;

function SnowflakeCrystalSvg({
  size,
  variant,
}: {
  size: number;
  variant: 'crystal' | 'filigree';
}) {
  if (variant === 'filigree') {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M12 2v20M3.34 7l17.32 10M20.66 7 3.34 17" />
        <polygon points="12,7.5 15.9,9.75 15.9,14.25 12,16.5 8.1,14.25 8.1,9.75" />
        <circle cx="12" cy="2" r="1" fill="currentColor" />
        <circle cx="12" cy="22" r="1" fill="currentColor" />
        <circle cx="3.34" cy="7" r="1" fill="currentColor" />
        <circle cx="20.66" cy="17" r="1" fill="currentColor" />
        <circle cx="20.66" cy="7" r="1" fill="currentColor" />
        <circle cx="3.34" cy="17" r="1" fill="currentColor" />
      </svg>
    );
  }

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M12 2v20M2 12h20" />
      <path d="m4.93 4.93 14.14 14.14M19.07 4.93 4.93 19.07" />
      <path d="m9.5 4.5 2.5 2.5 2.5-2.5" />
      <path d="m9.5 19.5 2.5-2.5 2.5 2.5" />
      <path d="m4.5 9.5 2.5 2.5-2.5 2.5" />
      <path d="m19.5 9.5-2.5 2.5 2.5 2.5" />
    </svg>
  );
}

function TopGarland() {
  return (
    <svg
      viewBox="0 0 1200 115"
      preserveAspectRatio="none"
      fill="none"
      className="absolute inset-x-0 top-0 hidden h-28 w-full opacity-85 md:block"
    >
      <path
        d="M170 76 Q600 110 1030 76"
        stroke="#FDE047"
        strokeOpacity="0.38"
        strokeWidth="1.2"
        strokeDasharray="4 4"
      />
      {GARLAND_LIGHTS.map((light) => (
        <g
          key={light.x}
          className="kd-twinkle"
          style={{ animationDelay: light.delay }}
        >
          <circle
            cx={light.x}
            cy={light.y}
            r="6.5"
            fill={light.color}
            fillOpacity="0.24"
          />
          <circle cx={light.x} cy={light.y} r="2.7" fill={light.color} />
        </g>
      ))}
    </svg>
  );
}

/**
 * Adornos posicionados exactamente sobre la cápsula del Navbar (z-[51])
 * sin modificar Navbar.tsx y sin interceptar clics.
 */
function NavbarLogoAccents() {
  return (
    <div className="pointer-events-none fixed inset-x-0 top-0 z-[51] px-4 pt-3 sm:px-6 lg:px-14 lg:pt-4">
      <div className="relative mx-auto h-16 max-w-360 lg:h-[68px]">
        {/* Gorro navideño sobre la "K" del logotipo Killa Digital */}
        <svg
          viewBox="0 0 64 52"
          fill="none"
          className="absolute -top-3.5 left-2.5 h-10 w-12 -rotate-12 drop-shadow-[0_4px_8px_rgba(0,0,0,0.28)] sm:left-4 sm:h-11 sm:w-14"
        >
          {/* Cuerpo rojo del gorro */}
          <path
            d="M12 34C14 16 28 8 43 12c6 2 10 8 11 16l-6 2c-1-6-4-9-9-10-4 6-4 11-3 14H12Z"
            fill="#DC2626"
          />
          <path
            d="M16 32C18 19 28 13 39 14"
            stroke="#FCA5A5"
            strokeOpacity="0.55"
            strokeWidth="2"
            strokeLinecap="round"
          />
          {/* Borde blanco esponjoso */}
          <rect x="8" y="31" width="32" height="9" rx="4.5" fill="white" />
          {/* Pompón */}
          <circle cx="52" cy="31" r="5.5" fill="white" />
        </svg>

        {/* Ramillete de acebo y campana sobre la esquina derecha del Navbar */}
        <svg
          viewBox="0 0 72 48"
          fill="none"
          className="absolute -top-2.5 right-4 hidden h-10 w-14 drop-shadow-[0_4px_8px_rgba(0,0,0,0.25)] lg:block"
        >
          <path d="M36 18C24 8 12 10 8 20c6 4 16 4 28-2Z" fill="#16A34A" />
          <path d="M36 18C48 8 60 10 64 20c-6 4-16 4-28-2Z" fill="#15803D" />
          <circle cx="32" cy="18" r="3.4" fill="#EF4444" />
          <circle cx="40" cy="18" r="3.4" fill="#DC2626" />
          <circle cx="36" cy="22.5" r="3.4" fill="#F87171" />
        </svg>
      </div>
    </div>
  );
}

function CornerOrnaments() {
  return (
    <>
      {/* Esquina superior izquierda (debajo del Navbar): Corona + esfera con calado */}
      <svg
        viewBox="0 0 210 175"
        fill="none"
        className="absolute top-[74px] left-2 h-28 w-36 drop-shadow-[0_10px_18px_rgba(0,0,0,0.22)] sm:left-4 sm:h-32 sm:w-40 lg:top-[82px] lg:left-12 lg:h-36 lg:w-44"
      >
        <defs>
          <radialGradient id="kd-wreath-green" cx="40%" cy="35%" r="70%">
            <stop offset="0%" stopColor="#22C55E" />
            <stop offset="65%" stopColor="#15803D" />
            <stop offset="100%" stopColor="#14532D" />
          </radialGradient>
          <radialGradient id="kd-bauble-ruby" cx="35%" cy="30%" r="70%">
            <stop offset="0%" stopColor="#FDA4AF" />
            <stop offset="45%" stopColor="#E11D48" />
            <stop offset="100%" stopColor="#881337" />
          </radialGradient>
          <linearGradient id="kd-gold-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FEF08A" />
            <stop offset="100%" stopColor="#D97706" />
          </linearGradient>
        </defs>

        {/* Esfera con patrón calado colgando */}
        <g className="kd-ornament" style={{ transformOrigin: '126px 4px' }}>
          <line
            x1="126"
            y1="4"
            x2="126"
            y2="56"
            stroke="url(#kd-gold-grad)"
            strokeWidth="1.6"
          />
          <rect
            x="121"
            y="54"
            width="10"
            height="6"
            rx="1.5"
            fill="url(#kd-gold-grad)"
          />
          <circle cx="126" cy="79" r="19" fill="url(#kd-bauble-ruby)" />
          <path
            d="M108 75h36M108 83h36"
            stroke="#FEF08A"
            strokeOpacity="0.65"
            strokeWidth="1.3"
            strokeDasharray="3 2.5"
          />
          <path
            d="M126 67l2 4.2 4.6.6-3.3 3.2.8 4.5-4.1-2.2-4.1 2.2.8-4.5-3.3-3.2 4.6-.6Z"
            fill="#FEF08A"
            fillOpacity="0.85"
          />
          <ellipse
            cx="119"
            cy="70"
            rx="4.5"
            ry="2.2"
            transform="rotate(-30 119 70)"
            fill="white"
            fillOpacity="0.45"
          />
        </g>

        {/* Corona navideña completa */}
        <g
          className="kd-ornament-delayed"
          style={{ transformOrigin: '54px 4px' }}
        >
          <line
            x1="54"
            y1="4"
            x2="54"
            y2="22"
            stroke="url(#kd-gold-grad)"
            strokeWidth="1.6"
          />
          <circle
            cx="54"
            cy="52"
            r="26"
            stroke="url(#kd-wreath-green)"
            strokeWidth="13"
          />
          <circle
            cx="54"
            cy="52"
            r="26"
            stroke="#4ADE80"
            strokeOpacity="0.45"
            strokeWidth="11"
            strokeDasharray="5 7"
          />
          {/* Bastones de caramelo */}
          <path
            d="M31 48v10a4 4 0 0 0 8 0"
            stroke="white"
            strokeWidth="3.2"
            strokeLinecap="round"
          />
          <path
            d="M31 48v10a4 4 0 0 0 8 0"
            stroke="#EF4444"
            strokeWidth="3.2"
            strokeLinecap="round"
            strokeDasharray="2.5 3"
          />
          <path
            d="M77 48v10a4 4 0 0 1-8 0"
            stroke="white"
            strokeWidth="3.2"
            strokeLinecap="round"
          />
          <path
            d="M77 48v10a4 4 0 0 1-8 0"
            stroke="#EF4444"
            strokeWidth="3.2"
            strokeLinecap="round"
            strokeDasharray="2.5 3"
          />
          {/* Bayas y esferas */}
          <circle cx="37" cy="36" r="2.8" fill="#EF4444" />
          <circle cx="71" cy="36" r="2.8" fill="#EF4444" />
          <circle cx="42" cy="71" r="3.2" fill="#38BDF8" />
          <circle cx="66" cy="71" r="3.2" fill="#FACC15" />
          <circle cx="54" cy="78" r="2.8" fill="#EF4444" />
          {/* Moño rojo superior */}
          <path
            d="M54 26c-10-8-19-3-15 5 2 6 11 4 15-5Zm0 0c10-8 19-3 15 5-2 6-11 4-15-5Z"
            fill="#DC2626"
          />
          <path
            d="M51 28 43 42M57 28 65 42"
            stroke="#EF4444"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <circle cx="54" cy="27" r="3.8" fill="#F87171" />
        </g>
      </svg>

      {/* Esquina superior derecha (debajo del Navbar): Campanas dobles + estrella calada */}
      <svg
        viewBox="0 0 210 175"
        fill="none"
        className="absolute top-[74px] right-2 hidden h-28 w-36 drop-shadow-[0_10px_18px_rgba(0,0,0,0.22)] sm:right-4 sm:block sm:h-32 sm:w-40 lg:top-[82px] lg:right-12 lg:h-36 lg:w-44"
      >
        <defs>
          <linearGradient id="kd-bell-gold" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FEF9C3" />
            <stop offset="45%" stopColor="#FACC15" />
            <stop offset="100%" stopColor="#B45309" />
          </linearGradient>
        </defs>

        {/* Estrella calada colgante */}
        <g className="kd-ornament" style={{ transformOrigin: '86px 4px' }}>
          <line
            x1="86"
            y1="4"
            x2="86"
            y2="48"
            stroke="#FDE047"
            strokeOpacity="0.85"
            strokeWidth="1.5"
          />
          <circle cx="86" cy="50" r="2.8" stroke="#FDE047" strokeWidth="1.5" />
          <path
            d="M86 53l5.8 11.8 13 1.9-9.4 9.2 2.2 13L86 82.8l-11.6 6.1 2.2-13-9.4-9.2 13-1.9Z"
            fill="#FACC15"
            fillOpacity="0.22"
            stroke="#FEF08A"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <path
            d="M86 60v22.8M73.2 66.7l25.6 12.2M98.8 66.7 73.2 78.9"
            stroke="#FEF08A"
            strokeOpacity="0.7"
            strokeWidth="1.1"
          />
        </g>

        {/* Campanas dobles con hojas de acebo */}
        <g
          className="kd-ornament-delayed"
          style={{ transformOrigin: '154px 4px' }}
        >
          <line
            x1="154"
            y1="4"
            x2="154"
            y2="24"
            stroke="#FDE047"
            strokeWidth="1.6"
          />
          <path d="M154 28c-12-10-24-8-28 2 6 4 16 4 28-2Z" fill="#16A34A" />
          <path d="M154 28c12-10 24-8 28 2-6 4-16 4-28-2Z" fill="#15803D" />

          <g transform="rotate(-14 142 52)">
            <path
              d="M142 32c-9 0-14 7-15 18l-4 7h38l-4-7c-1-11-6-18-15-18Z"
              fill="url(#kd-bell-gold)"
            />
            <path
              d="M128 50h28"
              stroke="#FEF9C3"
              strokeOpacity="0.7"
              strokeWidth="1.4"
              strokeDasharray="3 2"
            />
            <circle cx="142" cy="60" r="3.5" fill="#FEF08A" />
          </g>

          <g transform="rotate(14 166 52)">
            <path
              d="M166 32c-9 0-14 7-15 18l-4 7h38l-4-7c-1-11-6-18-15-18Z"
              fill="url(#kd-bell-gold)"
            />
            <path
              d="M152 50h28"
              stroke="#FEF9C3"
              strokeOpacity="0.7"
              strokeWidth="1.4"
              strokeDasharray="3 2"
            />
            <circle cx="166" cy="60" r="3.5" fill="#FEF08A" />
          </g>

          <circle cx="150" cy="28" r="3.6" fill="#EF4444" />
          <circle cx="158" cy="28" r="3.6" fill="#DC2626" />
          <circle cx="154" cy="33" r="3.6" fill="#F87171" />
        </g>
      </svg>

      {/* Esquina inferior izquierda (sobre el footer): Muñeco + Árbol + Regalo + Hombre de jengibre */}
      <svg
        viewBox="0 0 265 165"
        fill="none"
        className="absolute bottom-16 left-3 hidden h-28 w-44 opacity-95 drop-shadow-[0_10px_18px_rgba(0,0,0,0.2)] sm:block lg:bottom-20 lg:left-6 lg:h-32 lg:w-52"
      >
        {/* Muñeco de nieve */}
        <g>
          <circle cx="42" cy="126" r="24" fill="white" />
          <circle cx="42" cy="92" r="17" fill="white" />
          <rect x="26" y="74" width="32" height="4" rx="2" fill="#1E293B" />
          <rect x="31" y="58" width="22" height="17" rx="3" fill="#1E293B" />
          <rect x="31" y="70" width="22" height="3.5" fill="#EF4444" />
          <circle cx="37" cy="89" r="2" fill="#0F172A" />
          <circle cx="47" cy="89" r="2" fill="#0F172A" />
          <path d="M42 92 53 95 42 97Z" fill="#F97316" />
          <path
            d="M37 99q5 4 10 0"
            stroke="#0F172A"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <rect x="28" y="104" width="28" height="6" rx="3" fill="#EF4444" />
          <path
            d="M48 108v14"
            stroke="#DC2626"
            strokeWidth="5.5"
            strokeLinecap="round"
          />
          <circle cx="42" cy="121" r="2.2" fill="#0F172A" />
          <circle cx="42" cy="131" r="2.2" fill="#0F172A" />
          <path
            d="M20 118 8 108M12 111l-4 3M64 118l12-10M72 111l4 3"
            stroke="#78350F"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
        </g>

        {/* Árbol de Navidad */}
        <g>
          <rect x="108" y="130" width="16" height="20" rx="3" fill="#92400E" />
          <path d="M116 56 72 132h88L116 56Z" fill="#15803D" />
          <path d="M116 38 80 100h72L116 38Z" fill="#16A34A" />
          <path d="M116 22 88 72h56L116 22Z" fill="#22C55E" />
          <path
            d="M95 62q21 11 42 0M86 90q30 14 60 0M77 118q39 16 78 0"
            stroke="#FEF08A"
            strokeOpacity="0.8"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <circle cx="106" cy="54" r="3.2" fill="#EF4444" />
          <circle cx="126" cy="60" r="3.2" fill="#FACC15" />
          <circle cx="98" cy="84" r="3.5" fill="#38BDF8" />
          <circle cx="118" cy="80" r="3.4" fill="#EF4444" />
          <circle cx="134" cy="88" r="3.5" fill="#FACC15" />
          <circle cx="90" cy="112" r="3.8" fill="#FACC15" />
          <circle cx="114" cy="110" r="3.8" fill="#F43F5E" />
          <circle cx="140" cy="114" r="3.8" fill="#38BDF8" />
          <path
            d="M116 6 119.2 12.6 126.5 13.6 121.2 18.7 122.5 26 116 22.5 109.5 26 110.8 18.7 105.5 13.6 112.8 12.6Z"
            fill="#FDE047"
            className="kd-twinkle"
          />
        </g>

        {/* Caja de regalo */}
        <g>
          <rect x="160" y="122" width="32" height="28" rx="4" fill="#EF4444" />
          <rect x="157" y="116" width="38" height="7" rx="2.5" fill="#DC2626" />
          <rect x="173" y="116" width="6" height="34" fill="#FEF08A" />
          <path
            d="M176 116c-6-7-12-3-9 2 2 3 7 2 9-2Zm0 0c6-7 12-3 9 2-2 3-7 2-9-2Z"
            fill="#FACC15"
          />
        </g>

        {/* Hombre de jengibre */}
        <g>
          <circle cx="226" cy="106" r="11" fill="#D97706" />
          <rect x="216" y="116" width="20" height="21" rx="7" fill="#D97706" />
          {/* Brazos y piernas */}
          <path
            d="M216 121h-10M236 121h10M221 136v13M231 136v13"
            stroke="#D97706"
            strokeWidth="7"
            strokeLinecap="round"
          />
          {/* Glaseado y botones */}
          <path
            d="M207 121h4M241 121h4M221 146v3M231 146v3"
            stroke="white"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <circle cx="222" cy="104" r="1.5" fill="white" />
          <circle cx="230" cy="104" r="1.5" fill="white" />
          <path
            d="M222 109q4 3 8 0"
            stroke="white"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <circle cx="226" cy="123" r="1.8" fill="#EF4444" />
          <circle cx="226" cy="130" r="1.8" fill="#22C55E" />
        </g>
      </svg>
    </>
  );
}

export function ChristmasDecorations() {
  return (
    <>
      <NavbarLogoAccents />

      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-40 overflow-hidden select-none"
      >
        <style>{CSS}</style>

        <TopGarland />
        <CornerOrnaments />

        {SNOWFLAKES.map((flake) => {
          const style = {
            left: flake.left,
            animationDuration: flake.duration,
            animationDelay: flake.delay,
            opacity: flake.opacity,
            '--drift': flake.drift,
          } as CSSProperties;

          return (
            <span
              key={flake.id}
              style={style}
              className="kd-snowflake absolute -top-8 text-white drop-shadow-[0_2px_6px_rgba(255,255,255,0.35)]"
            >
              {flake.variant === 'dot' ? (
                <span
                  style={{ width: flake.size, height: flake.size }}
                  className="block rounded-full bg-white/90"
                />
              ) : (
                <SnowflakeCrystalSvg
                  size={flake.size}
                  variant={flake.variant}
                />
              )}
            </span>
          );
        })}
      </div>
    </>
  );
}
