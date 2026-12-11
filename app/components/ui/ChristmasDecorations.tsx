'use client';

import { type CSSProperties, useState } from 'react';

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
    size: 17,
    duration: '14s',
    delay: '-2s',
    drift: '18px',
    opacity: 0.72,
    variant: 'crystal',
  },
  {
    id: 2,
    left: '10%',
    size: 5.5,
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
    size: 6.5,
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
      transform: rotate(-3.5deg);
    }
    50% {
      transform: rotate(3.5deg);
    }
  }

  @keyframes kd-twinkle {
    0%, 100% {
      opacity: 0.45;
      transform: scale(0.88);
    }
    50% {
      opacity: 1;
      transform: scale(1.18);
    }
  }

  @keyframes kd-sleigh-fly {
    0% {
      transform: translateX(-160px) translateY(8px);
      opacity: 0;
    }
    10% {
      opacity: 0.85;
    }
    85% {
      opacity: 0.85;
    }
    100% {
      transform: translateX(105vw) translateY(-10px);
      opacity: 0;
    }
  }

  .kd-snowflake {
    animation-name: kd-snow-fall;
    animation-timing-function: linear;
    animation-iteration-count: infinite;
    will-change: transform;
  }

  .kd-ornament {
    animation: kd-ornament-sway 5s ease-in-out infinite;
  }

  .kd-ornament-delayed {
    animation: kd-ornament-sway 6s ease-in-out -2.1s infinite;
  }

  .kd-twinkle {
    transform-box: fill-box;
    transform-origin: center;
    animation: kd-twinkle 3s ease-in-out infinite;
  }

  .kd-sleigh {
    animation: kd-sleigh-fly 28s linear infinite;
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
    .kd-twinkle,
    .kd-sleigh {
      animation: none !important;
    }
  }
`;

/** Definiciones globales de degradados 3D, iluminación y sombras realistas */
function SharedChristmasDefs() {
  return (
    <svg
      width="0"
      height="0"
      className="pointer-events-none absolute"
      aria-hidden="true"
    >
      <defs>
        <filter
          id="kd-garlandShadow"
          x="-20%"
          y="-20%"
          width="140%"
          height="150%"
        >
          <feDropShadow
            dx="0"
            dy="5"
            stdDeviation="3.8"
            floodColor="#021810"
            floodOpacity="0.6"
          />
        </filter>
        <filter
          id="kd-ornamentShadow"
          x="-25%"
          y="-25%"
          width="150%"
          height="150%"
        >
          <feDropShadow
            dx="1"
            dy="3"
            stdDeviation="2.2"
            floodColor="#000000"
            floodOpacity="0.45"
          />
        </filter>
        <filter id="kd-softRelief" x="-15%" y="-15%" width="130%" height="135%">
          <feDropShadow
            dx="0"
            dy="1.5"
            stdDeviation="1.2"
            floodColor="#000000"
            floodOpacity="0.35"
          />
        </filter>

        {/* Campanas metálicas */}
        <linearGradient id="kd-goldBellBody" x1="0%" y1="0%" x2="100%" y2="20%">
          <stop offset="0%" stopColor="#B45309" />
          <stop offset="28%" stopColor="#FEF08A" />
          <stop offset="52%" stopColor="#F59E0B" />
          <stop offset="82%" stopColor="#92400E" />
          <stop offset="100%" stopColor="#FDE047" />
        </linearGradient>

        {/* Esferas 3D */}
        <radialGradient id="kd-redBauble3D" cx="32%" cy="28%" r="72%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="14%" stopColor="#FCA5A5" />
          <stop offset="48%" stopColor="#DC2626" />
          <stop offset="85%" stopColor="#7F1D1D" />
          <stop offset="100%" stopColor="#450A0A" />
        </radialGradient>

        <radialGradient id="kd-goldBauble3D" cx="32%" cy="28%" r="72%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="16%" stopColor="#FEF9C3" />
          <stop offset="50%" stopColor="#F59E0B" />
          <stop offset="85%" stopColor="#92400E" />
          <stop offset="100%" stopColor="#451A03" />
        </radialGradient>

        <radialGradient id="kd-cyanBauble3D" cx="32%" cy="28%" r="72%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="16%" stopColor="#BAE6FD" />
          <stop offset="50%" stopColor="#0284C7" />
          <stop offset="85%" stopColor="#075985" />
          <stop offset="100%" stopColor="#082F49" />
        </radialGradient>

        {/* Terciopelo rojo */}
        <linearGradient
          id="kd-velvetRibbon"
          x1="0%"
          y1="0%"
          x2="100%"
          y2="100%"
        >
          <stop offset="0%" stopColor="#EF4444" />
          <stop offset="50%" stopColor="#B91C1C" />
          <stop offset="100%" stopColor="#7F1D1D" />
        </linearGradient>

        {/* Nieve volumétrica 3D */}
        <radialGradient id="kd-snowSphere3D" cx="35%" cy="28%" r="72%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="55%" stopColor="#F8FAFC" />
          <stop offset="82%" stopColor="#CBD5E1" />
          <stop offset="100%" stopColor="#94A3B8" />
        </radialGradient>

        {/* Galleta de jengibre horneada */}
        <radialGradient id="kd-gingerbread3D" cx="42%" cy="35%" r="68%">
          <stop offset="0%" stopColor="#D97706" />
          <stop offset="60%" stopColor="#B45309" />
          <stop offset="88%" stopColor="#92400E" />
          <stop offset="100%" stopColor="#78350F" />
        </radialGradient>

        {/* Cinta dorada satinada para regalo */}
        <linearGradient
          id="kd-giftGoldRibbon"
          x1="0%"
          y1="0%"
          x2="100%"
          y2="100%"
        >
          <stop offset="0%" stopColor="#FEF08A" />
          <stop offset="45%" stopColor="#FACC15" />
          <stop offset="100%" stopColor="#CA8A04" />
        </linearGradient>

        {/* Cara frontal y lateral de caja de regalo */}
        <linearGradient id="kd-giftBoxFront" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#EF4444" />
          <stop offset="100%" stopColor="#B91C1C" />
        </linearGradient>
        <linearGradient id="kd-giftBoxSide" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#991B1B" />
          <stop offset="100%" stopColor="#7F1D1D" />
        </linearGradient>

        {/* Tronco con textura */}
        <linearGradient id="kd-treeTrunk3D" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#451A03" />
          <stop offset="45%" stopColor="#92400E" />
          <stop offset="100%" stopColor="#451A03" />
        </linearGradient>
      </defs>
    </svg>
  );
}

/** Ramita densa de pino con 3 niveles de profundidad y toque de escarcha */
function PineSprig({
  x,
  y,
  angle,
  scale = 1,
}: {
  x: number;
  y: number;
  angle: number;
  scale?: number;
}) {
  const needles = [
    { dx: -15, dy: -8, w: 2.1, c: '#022C22' },
    { dx: -12, dy: -13, w: 1.9, c: '#022C22' },
    { dx: -5, dy: -16, w: 2.0, c: '#022C22' },
    { dx: 3, dy: -16, w: 1.9, c: '#022C22' },
    { dx: 10, dy: -13, w: 2.0, c: '#022C22' },
    { dx: 15, dy: -7, w: 1.9, c: '#022C22' },
    { dx: -14, dy: 9, w: 2.1, c: '#022C22' },
    { dx: -7, dy: 15, w: 2.0, c: '#022C22' },
    { dx: 2, dy: 16, w: 2.0, c: '#022C22' },
    { dx: 10, dy: 13, w: 1.9, c: '#022C22' },
    { dx: 15, dy: 7, w: 1.9, c: '#022C22' },
    { dx: -13, dy: -5, w: 1.6, c: '#064E3B' },
    { dx: -9, dy: -11, w: 1.6, c: '#065F46' },
    { dx: -2, dy: -14, w: 1.6, c: '#064E3B' },
    { dx: 6, dy: -13, w: 1.6, c: '#065F46' },
    { dx: 13, dy: -9, w: 1.5, c: '#064E3B' },
    { dx: -12, dy: 6, w: 1.6, c: '#065F46' },
    { dx: -4, dy: 13, w: 1.6, c: '#064E3B' },
    { dx: 5, dy: 14, w: 1.6, c: '#065F46' },
    { dx: 12, dy: 10, w: 1.5, c: '#064E3B' },
    { dx: -10, dy: -4, w: 1.15, c: '#059669' },
    { dx: -5, dy: -9, w: 1.15, c: '#10B981' },
    { dx: 1, dy: -11, w: 1.15, c: '#059669' },
    { dx: 8, dy: -9, w: 1.1, c: '#34D399' },
    { dx: -9, dy: 5, w: 1.15, c: '#10B981' },
    { dx: -2, dy: 10, w: 1.15, c: '#059669' },
    { dx: 6, dy: 10, w: 1.1, c: '#34D399' },
    { dx: -6, dy: -10, w: 0.85, c: '#ECFDF5' },
    { dx: 5, dy: 11, w: 0.85, c: '#ECFDF5' },
  ];

  return (
    <g transform={`translate(${x}, ${y}) rotate(${angle}) scale(${scale})`}>
      {needles.map((n, i) => (
        <path
          key={i}
          d={`M0 0 Q${Number((n.dx * 0.55).toFixed(2))} ${Number((n.dy * 0.45).toFixed(2))} ${n.dx} ${n.dy}`}
          stroke={n.c}
          strokeWidth={n.w}
          strokeLinecap="round"
        />
      ))}
    </g>
  );
}

/** Ramillete izquierdo que abraza exactamente el semicírculo del pill + gorro sobre la "K" */
function PillLeftCapGarland() {
  // Arco semicircular limpio desde arriba (48, 8) rodeando el borde izquierdo (10, 40) hasta abajo (48, 72)
  const capSprigs = Array.from({ length: 18 }, (_, i) => {
    const t = i / 17;
    const ang = -Math.PI * 0.44 - t * Math.PI * 1.12; // de -79° a -281° (abrazando el lado izquierdo)
    const x = 44 + Math.cos(ang) * 32;
    const y = 40 + Math.sin(ang) * 32;

    return {
      x: Number(x.toFixed(2)),
      y: Number(y.toFixed(2)),
      angle: -35 + ((i * 29) % 70),
      scale: Number((0.78 + (i % 3) * 0.08).toFixed(2)),
    };
  });

  return (
    <svg
      viewBox="0 0 92 128"
      fill="none"
      className="absolute -top-2 -left-2 h-[112px] w-[82px] lg:-top-2 lg:-left-2 lg:h-[122px] lg:w-[88px]"
    >
      <g filter="url(#kd-garlandShadow)">
        {/* Rama curva semicircular exacta */}
        <path
          d="M50 8 C24 8, 12 23, 12 40 C12 57, 24 72, 50 72"
          stroke="#291509"
          strokeWidth="5.5"
          strokeLinecap="round"
        />

        {capSprigs.map((s, idx) => (
          <PineSprig
            key={idx}
            x={s.x}
            y={s.y}
            angle={s.angle}
            scale={s.scale}
          />
        ))}

        {/* Cuentas doradas siguiendo la curva */}
        <path
          d="M47 10 C24 11, 14 25, 14 40 C14 55, 24 69, 47 70"
          stroke="#FBBF24"
          strokeWidth="2.2"
          strokeDasharray="1 4.8"
          strokeLinecap="round"
        />

        {/* Acebo con bayas 3D en el vértice izquierdo */}
        <g
          transform="translate(15, 42) rotate(74)"
          filter="url(#kd-ornamentShadow)"
        >
          <path
            d="M0 0 C-4.5 -5.5 -11 -4.5 -14.5 -8 C-13.5 -2.5 -18 0 -21.5 0 C-18 2.5 -13.5 4.5 -14.5 9 C-10 5.5 -4.5 5.5 0 0 Z"
            fill="#14532D"
            stroke="#052E16"
            strokeWidth="0.6"
          />
          <path
            d="M0 0 C4.5 -5.5 11 -4.5 14.5 -8 C13.5 -2.5 18 0 21.5 0 C18 2.5 13.5 4.5 14.5 9 C10 5.5 4.5 5.5 0 0 Z"
            fill="#166534"
            stroke="#052E16"
            strokeWidth="0.6"
          />
          <circle cx="-2.8" cy="1.1" r="2.9" fill="url(#kd-redBauble3D)" />
          <circle cx="2.9" cy="1.3" r="2.9" fill="url(#kd-redBauble3D)" />
          <circle cx="0" cy="-2.5" r="2.9" fill="url(#kd-redBauble3D)" />
        </g>

        {/* Esfera 3D roja colgante compacta (no tapa el texto en móvil) */}
        <g
          className="kd-ornament"
          style={{ transformOrigin: '42px 71px' }}
          filter="url(#kd-ornamentShadow)"
        >
          <line
            x1="42"
            y1="71"
            x2="42"
            y2="91"
            stroke="#FDE047"
            strokeWidth="1.4"
          />
          <rect
            x="39"
            y="89.5"
            width="6"
            height="3.8"
            rx="0.9"
            fill="#F59E0B"
          />
          <circle cx="42" cy="103" r="10.5" fill="url(#kd-redBauble3D)" />
          <path
            d="M32.5 100.5h19M32.5 105.5h19"
            stroke="#FEF08A"
            strokeOpacity="0.6"
            strokeWidth="1"
            strokeDasharray="2.2 1.8"
          />
        </g>
      </g>

      {/* Gorro navideño sobre la "K" de Killa Digital */}
      <g
        transform="translate(13, -3) rotate(-12)"
        filter="url(#kd-ornamentShadow)"
      >
        <path
          d="M10 28C12 12 24 6 37 9.5c5 1.6 8.5 6.8 9.5 13.5l-5 1.6c-1-5-3.4-7.6-7.7-8.5-3.4 5-3.4 9.2-2.5 11.9H10Z"
          fill="#DC2626"
        />
        <path
          d="M14 26C16 15 24 10.5 33.5 11.5"
          stroke="#FCA5A5"
          strokeOpacity="0.6"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        <rect x="7" y="25" width="27" height="7.6" rx="3.8" fill="#FFFFFF" />
        <circle cx="44.5" cy="25" r="4.6" fill="#FFFFFF" />
      </g>
    </svg>
  );
}

/** Ramillete derecho que abraza exactamente el semicírculo del pill en móvil y desktop + campanas 3D */
function PillRightCapGarland() {
  const capSprigs = Array.from({ length: 18 }, (_, i) => {
    const t = i / 17;
    const ang = -Math.PI * 0.56 + t * Math.PI * 1.12; // de -101° a +101° (abrazando el lado derecho)
    const x = 48 + Math.cos(ang) * 32;
    const y = 40 + Math.sin(ang) * 32;

    return {
      x: Number(x.toFixed(2)),
      y: Number(y.toFixed(2)),
      angle: -35 + ((i * 29) % 70),
      scale: Number((0.78 + (i % 3) * 0.08).toFixed(2)),
    };
  });

  return (
    <svg
      viewBox="0 0 92 128"
      fill="none"
      className="absolute -top-2 -right-2 h-[112px] w-[82px] lg:-top-2 lg:-right-2 lg:h-[122px] lg:w-[88px]"
    >
      <g filter="url(#kd-garlandShadow)">
        {/* Rama curva semicircular derecha exacta */}
        <path
          d="M42 8 C68 8, 80 23, 80 40 C80 57, 68 72, 42 72"
          stroke="#291509"
          strokeWidth="5.5"
          strokeLinecap="round"
        />

        {capSprigs.map((s, idx) => (
          <PineSprig
            key={idx}
            x={s.x}
            y={s.y}
            angle={s.angle}
            scale={s.scale}
          />
        ))}

        {/* Cuentas doradas siguiendo la curva */}
        <path
          d="M45 10 C68 11, 78 25, 78 40 C78 55, 68 69, 45 70"
          stroke="#FBBF24"
          strokeWidth="2.2"
          strokeDasharray="1 4.8"
          strokeLinecap="round"
        />

        {/* Campanas metálicas 3D con moño de terciopelo en el vértice derecho */}
        <g
          className="kd-ornament-delayed"
          style={{ transformOrigin: '60px 64px' }}
          filter="url(#kd-ornamentShadow)"
        >
          <g transform="translate(42, 58)">
            <g transform="translate(23, 9) rotate(-20)">
              <path
                d="M0 2.5 C-7 2.5 -9.5 12 -12 19 L12 19 C9.5 12 7 2.5 0 2.5 Z"
                fill="url(#kd-goldBellBody)"
                stroke="#78350F"
                strokeWidth="0.65"
              />
              <ellipse cx="0" cy="19" rx="12" ry="2.8" fill="#78350F" />
              <circle cx="0" cy="21" r="2.6" fill="#FDE047" />
            </g>

            <g transform="translate(11.5, 13) rotate(14)">
              <path
                d="M0 2.5 C-8 2.5 -10.5 14 -14 21.5 L14 21.5 C10.5 14 8 2.5 0 2.5 Z"
                fill="url(#kd-goldBellBody)"
                stroke="#78350F"
                strokeWidth="0.65"
              />
              <ellipse cx="0" cy="21.5" rx="14" ry="3.1" fill="#78350F" />
              <circle cx="0" cy="23.8" r="2.9" fill="#FEF08A" />
            </g>

            {/* Moño de terciopelo */}
            <path
              d="M15 10.5 C4.5 0 -4.5 5.2 2.5 14.5 C7 16.5 12 14 15 10.5 Z"
              fill="url(#kd-velvetRibbon)"
              stroke="#450A0A"
              strokeWidth="0.65"
            />
            <path
              d="M18.5 10.5 C29 0 38 5.2 31 14.5 C26.5 16.5 21.5 14 18.5 10.5 Z"
              fill="url(#kd-velvetRibbon)"
              stroke="#450A0A"
              strokeWidth="0.65"
            />
            <path
              d="M14 12 L5.5 30 L9.5 27.5 L11.5 31 L16 14 Z"
              fill="#991B1B"
            />
            <path
              d="M19.5 12 L28 29.5 L24 27 L22 30.5 L17.5 14 Z"
              fill="#B91C1C"
            />
            <rect
              x="13.2"
              y="7.5"
              width="7"
              height="6.5"
              rx="2"
              fill="url(#kd-velvetRibbon)"
              stroke="#FBBF24"
              strokeWidth="0.9"
            />
          </g>
        </g>
      </g>
    </svg>
  );
}

/** Tramo de guirnalda en onda natural (catenaria) que cuelga bajo el borde inferior del Navbar */
function SwagGarlandSegmentSVG() {
  // Onda catenaria real: sube en los extremos (y=6) y cuelga con gravedad en el centro (y=21)
  const needles = Array.from({ length: 34 }, (_, i) => {
    const t = i / 33;
    const x = 6 + t * 308;
    const y = 6 + Math.sin(t * Math.PI) * 14;
    return {
      x: Number(x.toFixed(2)),
      y: Number(y.toFixed(2)),
      angle: -30 + ((i * 23) % 60),
      scale: Number((0.76 + Math.sin(t * Math.PI) * 0.14).toFixed(2)),
    };
  });

  const fairyLights = [
    { x: 46, y: 12, color: '#FDE047', delay: '0s' },
    { x: 108, y: 18, color: '#FCA5A5', delay: '-0.8s' },
    { x: 160, y: 20, color: '#86EFAC', delay: '-1.5s' },
    { x: 212, y: 18, color: '#BAE6FD', delay: '-0.4s' },
    { x: 274, y: 12, color: '#FDE047', delay: '-1.2s' },
  ];

  return (
    <svg
      width="320"
      height="58"
      viewBox="0 0 320 58"
      fill="none"
      className="shrink-0"
    >
      <g filter="url(#kd-garlandShadow)">
        {/* Rama leñosa curva con caída gravitacional */}
        <path
          d="M0 6 Q160 34 320 6"
          stroke="#291509"
          strokeWidth="5.2"
          strokeLinecap="round"
        />

        {needles.map((n, idx) => (
          <PineSprig
            key={idx}
            x={n.x}
            y={n.y}
            angle={n.angle}
            scale={n.scale}
          />
        ))}

        {/* Cuentas doradas entrelazadas siguiendo la caída */}
        <path
          d="M0 8 Q80 28 160 22 Q240 28 320 8"
          stroke="#FBBF24"
          strokeWidth="2.1"
          strokeDasharray="1 4.8"
          strokeLinecap="round"
        />

        {/* Moño de terciopelo en el punto de sujeción izquierdo */}
        <g transform="translate(8, 6)" filter="url(#kd-ornamentShadow)">
          <path
            d="M0 0 C-7 -6 -13 -1 -8 5 C-4 7 0 4 0 0 Z"
            fill="url(#kd-velvetRibbon)"
          />
          <path
            d="M0 0 C7 -6 13 -1 8 5 C4 7 0 4 0 0 Z"
            fill="url(#kd-velvetRibbon)"
          />
          <path d="M-2 2 L-7 15 L-3 13 L-1 16 L0 3 Z" fill="#991B1B" />
          <path d="M2 2 L7 15 L3 13 L1 16 L0 3 Z" fill="#B91C1C" />
          <circle
            cx="0"
            cy="0"
            r="2.6"
            fill="#EF4444"
            stroke="#FBBF24"
            strokeWidth="0.8"
          />
        </g>

        {/* Adorno central colgando del punto más bajo de la onda (y=20) */}
        <g
          className="kd-ornament"
          style={{ transformOrigin: '160px 20px' }}
          filter="url(#kd-ornamentShadow)"
        >
          <line
            x1="160"
            y1="20"
            x2="160"
            y2="33"
            stroke="#FDE047"
            strokeWidth="1.2"
          />
          <rect
            x="157.5"
            y="31.5"
            width="5"
            height="3"
            rx="0.7"
            fill="#F59E0B"
          />
          <circle cx="160" cy="42" r="8" fill="url(#kd-goldBauble3D)" />
        </g>

        {/* Esferas 3D incrustadas en el follaje */}
        {[
          { cx: 74, cy: 15, r: 6.2, grad: 'url(#kd-redBauble3D)' },
          { cx: 246, cy: 15, r: 6.2, grad: 'url(#kd-cyanBauble3D)' },
        ].map((b, i) => (
          <g key={i} filter="url(#kd-ornamentShadow)">
            <circle cx={b.cx} cy={b.cy} r={b.r} fill={b.grad} />
          </g>
        ))}

        {/* Luces cálidas parpadeantes */}
        {fairyLights.map((l, i) => (
          <g key={i} className="kd-twinkle" style={{ animationDelay: l.delay }}>
            <circle cx={l.x} cy={l.y} r="5" fill={l.color} fillOpacity="0.28" />
            <circle cx={l.x} cy={l.y} r="2" fill={l.color} />
          </g>
        ))}
      </g>
    </svg>
  );
}

/** Conjunto superior que envuelve sin cortes la cápsula del Navbar tanto en móvil como en desktop */
function NavbarWrappingGarland() {
  return (
    <div className="pointer-events-none fixed inset-x-0 top-0 z-[51] px-4 pt-3 sm:px-6 lg:px-14 lg:pt-4">
      <div className="relative mx-auto h-16 max-w-360 lg:h-[68px]">
        {/* Guirnalda continua en ondas que conecta exactamente ambos semicírculos (left-8 a right-8) */}
        <div className="absolute inset-x-8 -bottom-[42px] flex justify-center overflow-hidden">
          <div className="flex origin-top scale-y-[0.78] items-start sm:scale-y-95">
            <SwagGarlandSegmentSVG />
            <SwagGarlandSegmentSVG />
            <SwagGarlandSegmentSVG />
            <SwagGarlandSegmentSVG />
            <SwagGarlandSegmentSVG />
          </div>
        </div>

        {/* Ramilletes curvos en ambos extremos del pill (visibles en celular y escritorio) */}
        <PillLeftCapGarland />
        <PillRightCapGarland />
      </div>
    </div>
  );
}

/** Silueta dorada del trineo de Papá Noel cruzando por debajo del header */
function SantaSleighSVG() {
  return (
    <svg
      width="116"
      height="34"
      viewBox="0 0 116 34"
      fill="none"
      className="opacity-85 drop-shadow"
    >
      <path
        d="M2 25C15 25 23 21 31 23"
        stroke="#FDE68A"
        strokeWidth="1.5"
        strokeDasharray="3 3"
      />
      <path
        d="M27 25H50M29 25C26 25 25 22 27 21M32 16H46L49 22H30L32 16Z"
        stroke="#FDE68A"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="37" cy="11.5" r="3" fill="#FCA5A5" />
      <path d="M34 10.5L37 6.5L40 10.5H34Z" fill="#EF4444" />
      <path
        d="M48 18L92 16"
        stroke="#FDE68A"
        strokeWidth="1"
        strokeOpacity="0.75"
      />
      <g fill="#FDE68A">
        <ellipse cx="71" cy="18" rx="5.2" ry="2.6" />
        <circle cx="76" cy="14" r="2.1" />
        <path d="M76 12L77 9M76 12L74 9" stroke="#FDE68A" strokeWidth="1.2" />
        <ellipse cx="94" cy="16" rx="5.2" ry="2.6" />
        <circle cx="99" cy="12" r="2.1" />
        <path d="M99 10L100 7M99 10L97 7" stroke="#FDE68A" strokeWidth="1.2" />
        <circle cx="101.8" cy="12" r="1.4" fill="#EF4444" />
      </g>
    </svg>
  );
}

/** Escena navideña inferior izquierda con acabado 3D realista (visible en móvil y desktop) */
function FestiveCornerSceneSVG() {
  // Agujas de pino densas para las 3 copas del árbol
  const treeTier3Sprigs = Array.from({ length: 13 }, (_, i) => ({
    x: 84 + i * 4.5,
    y: 112 + Math.sin((i / 12) * Math.PI) * 5,
    angle: -25 + ((i * 23) % 50),
    scale: 0.72,
  }));
  const treeTier2Sprigs = Array.from({ length: 10 }, (_, i) => ({
    x: 91 + i * 4.4,
    y: 86 + Math.sin((i / 9) * Math.PI) * 4,
    angle: -25 + ((i * 29) % 50),
    scale: 0.68,
  }));
  const treeTier1Sprigs = Array.from({ length: 7 }, (_, i) => ({
    x: 98 + i * 4.3,
    y: 61 + Math.sin((i / 6) * Math.PI) * 3,
    angle: -20 + ((i * 31) % 40),
    scale: 0.62,
  }));

  return (
    <svg
      viewBox="0 0 260 152"
      fill="none"
      className="h-20 w-36 drop-shadow-[0_10px_18px_rgba(0,0,0,0.32)] sm:h-24 sm:w-44 lg:h-28 lg:w-52"
    >
      {/* Sombra de contacto en el suelo */}
      <ellipse
        cx="130"
        cy="144"
        rx="116"
        ry="6"
        fill="#020617"
        fillOpacity="0.34"
      />

      {/* === 1. MUÑECO DE NIEVE 3D === */}
      <g filter="url(#kd-ornamentShadow)">
        {/* Brazos de rama con textura */}
        <path
          d="M21 108 L8 96 M13 101 L8 104 M11 98 L12 93"
          stroke="#5C2D0C"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <path
          d="M61 108 L74 96 M69 101 L74 104 M71 98 L70 93"
          stroke="#5C2D0C"
          strokeWidth="2.4"
          strokeLinecap="round"
        />

        {/* Cuerpo inferior esférico 3D */}
        <circle cx="41" cy="118" r="22" fill="url(#kd-snowSphere3D)" />
        {/* Sombra de oclusión proyectada por la cabeza */}
        <ellipse
          cx="41"
          cy="99"
          rx="13"
          ry="4.5"
          fill="#94A3B8"
          fillOpacity="0.45"
        />

        {/* Cabeza esférica 3D */}
        <circle cx="41" cy="86" r="15.5" fill="url(#kd-snowSphere3D)" />

        {/* Sombrero de copa realista con cinta roja */}
        <ellipse cx="41" cy="71.5" rx="15.5" ry="3" fill="#0F172A" />
        <path
          d="M30 71 L31.5 55 C31.5 53.5, 50.5 53.5, 50.5 55 L52 71 Z"
          fill="#1E293B"
        />
        <ellipse cx="41" cy="54.5" rx="9.5" ry="1.8" fill="#334155" />
        <path
          d="M30.5 67 Q41 69 51.5 67 L51.8 70.5 Q41 72.5 30.2 70.5 Z"
          fill="#DC2626"
        />

        {/* Ojos de carbón con brillo */}
        <circle cx="36" cy="83" r="2" fill="#0F172A" />
        <circle cx="35.4" cy="82.3" r="0.6" fill="#FFFFFF" />
        <circle cx="46" cy="83" r="2" fill="#0F172A" />
        <circle cx="45.4" cy="82.3" r="0.6" fill="#FFFFFF" />

        {/* Mejillas rosadas sutiles */}
        <ellipse
          cx="32.5"
          cy="87"
          rx="2.4"
          ry="1.3"
          fill="#FDA4AF"
          fillOpacity="0.55"
        />
        <ellipse
          cx="49.5"
          cy="87"
          rx="2.4"
          ry="1.3"
          fill="#FDA4AF"
          fillOpacity="0.55"
        />

        {/* Nariz de zanahoria 3D */}
        <path d="M41 85.5 L53.5 88.2 L41 90.5 Z" fill="#EA580C" />
        <path d="M41 85.5 L53.5 88.2 L41 88 Z" fill="#FB923C" />

        {/* Sonrisa de piedritas */}
        <path
          d="M35.5 92.5 Q41 96.5 46.5 92.5"
          stroke="#1E293B"
          strokeWidth="1.6"
          strokeLinecap="round"
        />

        {/* Bufanda tejida roja con caída y flecos */}
        <path
          d="M27.5 97 C33 101, 49 101, 54.5 97 C55.5 100, 54 103, 52 103.5 C46 105.5, 36 105.5, 30 103.5 C28 103, 26.5 100, 27.5 97 Z"
          fill="url(#kd-velvetRibbon)"
        />
        <path
          d="M46 102 L48 119 L54 118 L51.5 101 Z"
          fill="#DC2626"
          stroke="#7F1D1D"
          strokeWidth="0.6"
        />
        <path
          d="M48.5 119 v3 M51 118.7 v3 M53.5 118.3 v3"
          stroke="#FEF08A"
          strokeWidth="1.1"
          strokeLinecap="round"
        />

        {/* Botones 3D en el pecho */}
        <circle cx="41" cy="112" r="2.2" fill="#0F172A" />
        <circle cx="40.3" cy="111.3" r="0.6" fill="#94A3B8" />
        <circle cx="41" cy="121" r="2.2" fill="#0F172A" />
        <circle cx="40.3" cy="120.3" r="0.6" fill="#94A3B8" />
      </g>

      {/* === 2. ARBOLITO DE NAVIDAD FRONDOSO 3D === */}
      <g filter="url(#kd-ornamentShadow)">
        {/* Tronco cilíndrico */}
        <rect
          x="104"
          y="121"
          width="14"
          height="21"
          rx="2.5"
          fill="url(#kd-treeTrunk3D)"
        />

        {/* Silueta base de las 3 copas */}
        <path d="M111 54 L70 123 H152 L111 54 Z" fill="#064E3B" />
        <path d="M111 36 L77 94 H145 L111 36 Z" fill="#047857" />
        <path d="M111 20 L84 67 H138 L111 20 Z" fill="#059669" />

        {/* Follaje de agujas realistas en los bordes */}
        {treeTier3Sprigs.map((s, i) => (
          <PineSprig
            key={`t3-${i}`}
            x={s.x}
            y={s.y}
            angle={s.angle}
            scale={s.scale}
          />
        ))}
        {treeTier2Sprigs.map((s, i) => (
          <PineSprig
            key={`t2-${i}`}
            x={s.x}
            y={s.y}
            angle={s.angle}
            scale={s.scale}
          />
        ))}
        {treeTier1Sprigs.map((s, i) => (
          <PineSprig
            key={`t1-${i}`}
            x={s.x}
            y={s.y}
            angle={s.angle}
            scale={s.scale}
          />
        ))}

        {/* Guirnalda de cuentas doradas */}
        <path
          d="M91 58 Q111 69 131 58 M83 84 Q111 97 139 84 M75 111 Q111 126 147 111"
          stroke="#FBBF24"
          strokeWidth="2.1"
          strokeDasharray="1 4.5"
          strokeLinecap="round"
        />

        {/* Esferas 3D con brillo */}
        <circle cx="101" cy="51" r="3.2" fill="url(#kd-redBauble3D)" />
        <circle cx="121" cy="55" r="3.2" fill="url(#kd-goldBauble3D)" />
        <circle cx="94" cy="78" r="3.5" fill="url(#kd-cyanBauble3D)" />
        <circle cx="112" cy="74" r="3.4" fill="url(#kd-redBauble3D)" />
        <circle cx="127" cy="81" r="3.5" fill="url(#kd-goldBauble3D)" />
        <circle cx="87" cy="105" r="3.8" fill="url(#kd-goldBauble3D)" />
        <circle cx="110" cy="102" r="3.8" fill="url(#kd-redBauble3D)" />
        <circle cx="134" cy="106" r="3.8" fill="url(#kd-cyanBauble3D)" />

        {/* Estrella dorada biselada en la punta */}
        <path
          d="M111 4 L114.2 10.5 L121.3 11.5 L116.1 16.5 L117.4 23.5 L111 20.1 L104.6 23.5 L105.9 16.5 L100.7 11.5 L107.8 10.5 Z"
          fill="#FDE047"
          stroke="#D97706"
          strokeWidth="0.7"
          className="kd-twinkle"
        />
      </g>

      {/* === 3. CAJA DE REGALO EN PERSPECTIVA 3D === */}
      <g filter="url(#kd-ornamentShadow)">
        {/* Cara frontal */}
        <rect
          x="150"
          y="114"
          width="24"
          height="28"
          rx="1.5"
          fill="url(#kd-giftBoxFront)"
        />
        {/* Cara lateral derecha en perspectiva */}
        <polygon
          points="174,114 185,109 185,137 174,142"
          fill="url(#kd-giftBoxSide)"
        />

        {/* Cintas doradas verticales en ambas caras */}
        <rect
          x="159.5"
          y="114"
          width="5"
          height="28"
          fill="url(#kd-giftGoldRibbon)"
        />
        <polygon
          points="178,112.2 181.5,110.6 181.5,138.6 178,140.2"
          fill="#D97706"
        />

        {/* Sombra proyectada por la tapa */}
        <polygon
          points="150,114 174,114 185,109 185,112 174,117 150,117"
          fill="#450A0A"
          fillOpacity="0.45"
        />

        {/* Tapa 3D superior */}
        <polygon points="148,108 160,103 187,103 175,108" fill="#F87171" />
        <rect x="148" y="108" width="27" height="6" rx="1" fill="#EF4444" />
        <polygon points="175,108 187,103 187,109 175,114" fill="#991B1B" />

        {/* Cinta en la tapa */}
        <rect
          x="159"
          y="108"
          width="5.5"
          height="6"
          fill="url(#kd-giftGoldRibbon)"
        />
        <polygon points="159,108 170,103 175.5,103 164.5,108" fill="#FEF08A" />

        {/* Moño dorado multicapa */}
        <path
          d="M167 104 C160 96, 152 100, 158 105 C162 107, 165 105, 167 104 Z"
          fill="#FACC15"
          stroke="#B45309"
          strokeWidth="0.6"
        />
        <path
          d="M168 104 C175 96, 183 100, 177 105 C173 107, 170 105, 168 104 Z"
          fill="#EAB308"
          stroke="#B45309"
          strokeWidth="0.6"
        />
        <circle
          cx="167.5"
          cy="104"
          r="2.6"
          fill="#FEF08A"
          stroke="#B45309"
          strokeWidth="0.6"
        />
      </g>

      {/* === 4. GALLETA DE JENGIBRE 3D CON GLASEADO === */}
      <g filter="url(#kd-ornamentShadow)">
        {/* Cuerpo horneado con borde tostado */}
        <path
          d="M214 109 H203.5 C200.5 109, 200.5 115.5, 203.5 115.5 H212 V125 L208.5 138.5 C207.7 141.5, 213.8 143, 214.6 140 L218.5 128 H221.5 L225.4 140 C226.2 143, 232.3 141.5, 231.5 138.5 L228 125 V115.5 H236.5 C239.5 115.5, 239.5 109, 236.5 109 H226"
          fill="url(#kd-gingerbread3D)"
          stroke="#78350F"
          strokeWidth="1"
          strokeLinejoin="round"
        />
        {/* Cabeza horneada */}
        <circle
          cx="220"
          cy="99.5"
          r="10.8"
          fill="url(#kd-gingerbread3D)"
          stroke="#78350F"
          strokeWidth="1"
        />

        {/* Glaseado ondulado en puños y tobillos con relieve */}
        <g filter="url(#kd-softRelief)">
          <path
            d="M204.5 109.5 Q205.5 112.5 204.5 115 M235.5 109.5 Q234.5 112.5 235.5 115"
            stroke="#FFFFFF"
            strokeWidth="2.1"
            strokeLinecap="round"
          />
          <path
            d="M209.2 136.5 Q212 135 214.8 137.5 M225.2 137.5 Q228 135 230.8 136.5"
            stroke="#FFFFFF"
            strokeWidth="2.1"
            strokeLinecap="round"
          />
          {/* Cejas y sonrisa de glaseado */}
          <path
            d="M214.5 95.2 Q216.2 94 217.8 95.2 M222.2 95.2 Q223.8 94 225.5 95.2"
            stroke="#FFFFFF"
            strokeWidth="1.2"
            strokeLinecap="round"
          />
          <path
            d="M215.8 102.5 Q220 106.2 224.2 102.5"
            stroke="#FFFFFF"
            strokeWidth="1.7"
            strokeLinecap="round"
          />
        </g>

        {/* Ojos de glaseado con pupila */}
        <circle cx="216.2" cy="98" r="1.7" fill="#FFFFFF" />
        <circle cx="216.2" cy="98" r="0.8" fill="#1E293B" />
        <circle cx="223.8" cy="98" r="1.7" fill="#FFFFFF" />
        <circle cx="223.8" cy="98" r="0.8" fill="#1E293B" />

        {/* Mejillas rosadas */}
        <ellipse
          cx="213.5"
          cy="101"
          rx="1.8"
          ry="1.1"
          fill="#FDA4AF"
          fillOpacity="0.65"
        />
        <ellipse
          cx="226.5"
          cy="101"
          rx="1.8"
          ry="1.1"
          fill="#FDA4AF"
          fillOpacity="0.65"
        />

        {/* Corbatín verde glaseado */}
        <path
          d="M220 110.5 L216.5 108.5 V112.5 Z M220 110.5 L223.5 108.5 V112.5 Z"
          fill="#16A34A"
          stroke="#FFFFFF"
          strokeWidth="0.5"
        />

        {/* Botones de gomita 3D */}
        <circle cx="220" cy="116.5" r="2.1" fill="url(#kd-redBauble3D)" />
        <circle cx="220" cy="123" r="2.1" fill="url(#kd-goldBauble3D)" />
      </g>
    </svg>
  );
}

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

export function ChristmasDecorations() {
  const [enabled, setEnabled] = useState(true);

  return (
    <>
      <style>{CSS}</style>
      <SharedChristmasDefs />

      {enabled && (
        <>
          {/* Guirnalda frondosa 3D abrazando la cápsula del Navbar en móvil y desktop */}
          <NavbarWrappingGarland />

          {/* Capa ambiental de trineo y copos de nieve */}
          <div
            aria-hidden="true"
            className="pointer-events-none fixed inset-0 z-40 overflow-hidden select-none"
          >
            {/* Trineo de Papá Noel cruzando por debajo del header */}
            <div className="kd-sleigh fixed top-28 left-0 hidden sm:block lg:top-32">
              <SantaSleighSVG />
            </div>

            {/* Copos de nieve blancos y luminosos */}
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
                  className="kd-snowflake absolute -top-8 text-white drop-shadow-[0_2px_6px_rgba(255,255,255,0.45)]"
                >
                  {flake.variant === 'dot' ? (
                    <span
                      style={{ width: flake.size, height: flake.size }}
                      className="block rounded-full bg-white/95 shadow-[0_0_6px_rgba(255,255,255,0.8)]"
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
      )}

      {/* Escena navideña 3D + botón de control sobre la barra inferior (visible en móvil y desktop) */}
      <div className="fixed bottom-16 left-4 z-50 flex flex-col items-start sm:left-6 lg:bottom-[72px] lg:left-14">
        {enabled && (
          <div aria-hidden="true" className="pointer-events-none -mb-1.5">
            <FestiveCornerSceneSVG />
          </div>
        )}

        <button
          type="button"
          onClick={() => setEnabled((prev) => !prev)}
          title={
            enabled
              ? 'Ocultar decoración navideña'
              : 'Mostrar decoración navideña'
          }
          aria-label={
            enabled
              ? 'Ocultar decoración navideña'
              : 'Mostrar decoración navideña'
          }
          className="flex cursor-pointer items-center gap-1.5 rounded-full border border-white/25 bg-slate-950/75 px-3 py-1.5 text-[11px] font-semibold text-white shadow-lg backdrop-blur-md transition hover:bg-slate-900 sm:text-xs"
        >
          <span className="text-sm leading-none">{enabled ? '🎄' : '❄️'}</span>
          <span>{enabled ? 'Modo festivo' : 'Activar Navidad'}</span>
        </button>
      </div>
    </>
  );
}
