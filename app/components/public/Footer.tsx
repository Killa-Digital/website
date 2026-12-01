
import Link from "next/link";

export function Footer() {
    const year = 2026

    return (
        <footer
            className="
                pointer-events-none
                fixed inset-x-0 bottom-0 z-50
                px-4 pb-3
                sm:px-6
                lg:px-10 lg:pb-4
                xl:px-16
            "
        >
            <div
                className="
                    pointer-events-auto
                    relative mx-auto
                    flex h-11 max-w-[1600px]
                    items-center justify-between
                    gap-4 rounded-full
                    border border-white/15
                    bg-slate-950/20
                    px-4
                    shadow-[0_8px_32px_rgba(0,0,0,0.06)]
                    backdrop-blur-xl
                    sm:px-6
                    lg:h-12
                "
            >
                <div
                    className="
                        flex shrink-0 items-center gap-1.5
                        text-[10px] text-white/65
                        sm:text-xs
                    "
                >
                    <span>© {year}</span>

                    <Link
                        href="/"
                        className="
                            font-semibold text-white/90
                            transition-colors
                            hover:text-white
                            focus-visible:outline-2
                            focus-visible:outline-offset-4
                            focus-visible:outline-white
                        "
                    >
                        Killa Digital
                    </Link>
                </div>

                <div
                    className="
                        absolute left-1/2
                        hidden -translate-x-1/2
                        items-center gap-2
                        whitespace-nowrap
                        text-[11px] font-medium
                        text-white/65
                        md:flex
                    "
                >
                    <span
                        aria-hidden="true"
                        className="
                            h-1.5 w-1.5
                            rounded-full bg-white/70
                        "
                    />

                    <span>Hecho en Lima, Perú</span>
                </div>
                <Link
                    href="/contacto"
                    className="
                        group inline-flex shrink-0
                        items-center gap-2
                        rounded-full
                        text-[11px] font-semibold
                        text-white/85
                        transition-colors duration-300
                        hover:text-white
                        focus-visible:outline-2
                        focus-visible:outline-offset-4
                        focus-visible:outline-white
                        sm:text-xs
                    "
                >
                    Hablemos

                    <span
                        className="
                            flex h-6 w-6
                            items-center justify-center
                            rounded-full
                            border border-white/15
                            bg-white/10
                            transition-all duration-300
                            group-hover:bg-white
                            group-hover:text-slate-950
                        "
                    >
                        <svg
                            aria-hidden="true"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.8"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            className="
                                h-3.5 w-3.5
                                transition-transform duration-300
                                group-hover:rotate-12
                            "
                        >
                            <path d="M7 17 17 7M7 7h10v10" />
                        </svg>
                    </span>
                </Link>
            </div>
        </footer>
    );
}
