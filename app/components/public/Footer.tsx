import Link from 'next/link';

export function Footer() {
  const year = 2026;

  return (
    <footer className="pointer-events-none fixed inset-x-0 bottom-0 z-50 px-4 pb-3 tracking-normal sm:px-6 lg:px-14 lg:pb-4">
      <div className="pointer-events-auto relative mx-auto flex h-11 max-w-360 items-center justify-between gap-4 rounded-full border border-white/20 bg-slate-950/35 px-4 shadow-[0_8px_32px_rgba(0,0,0,0.14)] backdrop-blur-xl sm:px-6 lg:h-12">
        <div className="flex shrink-0 items-center gap-1.5 text-xs text-white/80">
          <span>© {year}</span>

          <Link
            href="/"
            className="font-semibold text-white transition-colors hover:text-white/85 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          >
            Killa Digital
          </Link>
        </div>

        <p className="absolute left-1/2 hidden -translate-x-1/2 text-xs font-medium whitespace-nowrap text-white/75 md:block">
          Todos los derechos reservados
        </p>

        <Link
          href="/contacto"
          className="group inline-flex shrink-0 items-center gap-2 rounded-full text-xs font-semibold text-white/90 transition-colors duration-300 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:text-sm"
        >
          Hablemos
          <span className="flex h-6 w-6 items-center justify-center rounded-full border border-white/20 bg-white/15 transition-all duration-300 group-hover:bg-white group-hover:text-slate-950">
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-3.5 w-3.5 transition-transform duration-300 group-hover:rotate-12"
            >
              <path d="M7 17 17 7M7 7h10v10" />
            </svg>
          </span>
        </Link>
      </div>
    </footer>
  );
}
