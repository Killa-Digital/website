import type { ReactNode } from 'react';

export type IconName =
  | 'arrow'
  | 'left'
  | 'right'
  | 'check'
  | 'expand'
  | 'close'
  | 'image'
  | 'layers'
  | 'zoomIn'
  | 'zoomOut'
  | 'flip'
  | 'rotate'
  | 'reset';

const ICON_PATHS: Record<IconName, ReactNode> = {
  arrow: <path d="M7 17 17 7M7 7h10v10" />,
  left: <path d="m14 6-6 6 6 6" />,
  right: <path d="m10 6 6 6-6 6" />,
  check: <path d="m5 12 4 4L19 6" />,
  expand: (
    <>
      <path d="M8 3H3v5M16 3h5v5" />
      <path d="M21 16v5h-5M3 16v5h5" />
    </>
  ),
  close: <path d="m6 6 12 12M18 6 6 18" />,
  image: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="3" />
      <circle cx="8.5" cy="8.5" r="1.5" />
      <path d="m3 17 6-6 4 4 3-3 5 5" />
    </>
  ),
  layers: (
    <>
      <path d="m12 3 9 5-9 5-9-5 9-5Z" />
      <path d="m3 12 9 5 9-5" />
      <path d="m3 16 9 5 9-5" />
    </>
  ),
  zoomIn: (
    <>
      <circle cx="11" cy="11" r="7" />
      <path d="m21 21-4.35-4.35M11 8v6M8 11h6" />
    </>
  ),
  zoomOut: (
    <>
      <circle cx="11" cy="11" r="7" />
      <path d="m21 21-4.35-4.35M8 11h6" />
    </>
  ),
  flip: (
    <>
      <path d="M12 3v18" />
      <path d="m8 7-5 5 5 5V7Z" />
      <path d="m16 7 5 5-5 5V7Z" />
    </>
  ),
  rotate: (
    <>
      <path d="M21 12a9 9 0 1 1-2.64-6.36" />
      <path d="M21 3v6h-6" />
    </>
  ),
  reset: (
    <>
      <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
      <path d="M3 3v5h5" />
    </>
  ),
};

export const controlButton =
  'flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-slate-950/65 text-white/90 backdrop-blur-md transition-all duration-200 hover:border-white/40 hover:bg-white hover:text-slate-950 disabled:cursor-not-allowed disabled:opacity-30 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:h-9 sm:w-9';

export function Icon({
  name,
  className = 'h-4 w-4',
}: {
  name: IconName;
  className?: string;
}) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      {ICON_PATHS[name]}
    </svg>
  );
}
