
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

const LINKS = [
    { href: "/", label: "Inicio" },
    { href: "/servicios", label: "Servicios" },
    { href: "/proyectos", label: "Proyectos" },
    { href: "/contacto", label: "Contacto" },
] as const;


function ArrowIcon({
                       className = "",
                   }: {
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
            <path d="M7 17 17 7M7 7h10v10" />
        </svg>
    );
}

export function Navbar() {
    const pathname = usePathname();

    const [open, setOpen] = useState(false);

    const headerRef = useRef<HTMLElement>(null);
    const toggleRef = useRef<HTMLButtonElement>(null);

    const isActive = (href: string) =>
        href === "/"
            ? pathname === "/"
            : pathname === href ||
            pathname.startsWith(`${href}/`);

    const activeIndex = LINKS.findIndex((link) =>
        isActive(link.href)
    );

    useEffect(() => {
        if (!open) return;

        const onKeyDown = (event: KeyboardEvent) => {
            if (event.key === "Escape") {
                setOpen(false);
                toggleRef.current?.focus();
            }
        };

        const onPointerDown = (event: PointerEvent) => {
            if (
                event.target instanceof Node &&
                !headerRef.current?.contains(event.target)
            ) {
                setOpen(false);
            }
        };

        window.addEventListener("keydown", onKeyDown);
        window.addEventListener("pointerdown", onPointerDown);

        return () => {
            window.removeEventListener("keydown", onKeyDown);
            window.removeEventListener("pointerdown", onPointerDown);
        };
    }, [open]);

    useEffect(() => {
        const media = window.matchMedia("(min-width: 1024px)");

        const onChange = (event: MediaQueryListEvent) => {
            if (event.matches) {
                setOpen(false);
            }
        };

        media.addEventListener("change", onChange);

        return () => {
            media.removeEventListener("change", onChange);
        };
    }, []);

    return (
        <header
            ref={headerRef}
            className="
                pointer-events-none
                fixed inset-x-0 top-0 z-50
                px-4 pt-3
                sm:px-6
                lg:px-10 lg:pt-4
                xl:px-16
            "
        >
            <div
                className="
                    pointer-events-auto
                    relative mx-auto
                    max-w-[1600px]
                "
            >
                <div
                    className="
                        relative flex h-16
                        items-center justify-between
                        gap-4
                        rounded-full
                        border border-white/20
                        bg-slate-950/20
                        px-4
                        shadow-[0_8px_32px_rgba(0,0,0,0.08)]
                        backdrop-blur-xl
                        sm:px-6
                        lg:h-[68px] lg:px-6
                    "
                >

                    <Link
                        href="/"
                        aria-label="Killa Digital, inicio"
                        onClick={() => setOpen(false)}
                        className="
                            group inline-flex shrink-0
                            items-center
                            text-[25px] font-extrabold
                            leading-none tracking-[-0.065em]
                            text-white
                            transition-opacity
                            hover:opacity-85
                            focus-visible:outline-2
                            focus-visible:outline-offset-4
                            focus-visible:outline-white
                            lg:text-[28px]
                        "
                    >
                        killa
                        <span className="font-light">
                            digital
                        </span>

                        <span
                            aria-hidden="true"
                            className="
                                ml-0.5 text-white/80
                                transition-transform duration-300
                                group-hover:-translate-y-0.5
                            "
                        >
                            .
                        </span>
                    </Link>

                    <nav
                        aria-label="Navegación principal"
                        className="
                            absolute left-1/2
                            hidden -translate-x-1/2
                            rounded-full
                            border border-white/10
                            bg-white/[0.07]
                            p-1
                            lg:block
                        "
                    >
                        <div
                            className="
                                relative grid grid-cols-4
                                items-center
                            "
                        >

                            {activeIndex >= 0 && (
                                <span
                                    aria-hidden="true"
                                    className="
                                        pointer-events-none
                                        absolute inset-y-0 left-0
                                        rounded-full bg-white
                                        shadow-sm
                                        transition-transform
                                        duration-500
                                        ease-[cubic-bezier(0.22,1,0.36,1)]
                                        motion-reduce:transition-none
                                    "
                                    style={{
                                        width: `${100 / LINKS.length}%`,
                                        transform: `translateX(${activeIndex * 100}%)`,
                                    }}
                                />
                            )}

                            {LINKS.map((link) => {
                                const active = isActive(link.href);

                                return (
                                    <Link
                                        key={link.href}
                                        href={link.href}
                                        aria-current={
                                            active ? "page" : undefined
                                        }
                                        className={`
                                            relative z-10
                                            flex items-center justify-center
                                            whitespace-nowrap
                                            rounded-full
                                            px-4 py-2.5
                                            text-[13px] font-medium
                                            transition-colors duration-300
                                            focus-visible:outline-2
                                            focus-visible:outline-offset-2
                                            focus-visible:outline-white
                                            xl:px-6
                                            ${
                                            active
                                                ? "text-slate-950"
                                                : "text-white/80 hover:text-white"
                                        }
                                        `}
                                    >
                                        {link.label}
                                    </Link>
                                );
                            })}
                        </div>
                    </nav>

                    <Link
                        href="/contacto"
                        className="
                            group hidden shrink-0
                            items-center gap-3
                            rounded-full bg-white
                            py-2 pl-5 pr-2
                            text-xs font-bold
                            text-slate-950
                            transition-all duration-300
                            hover:bg-white/90
                            hover:shadow-lg
                            focus-visible:outline-2
                            focus-visible:outline-offset-4
                            focus-visible:outline-white
                            lg:inline-flex
                        "
                    >
                        Iniciar proyecto

                        <span
                            className="
                                flex h-8 w-8
                                items-center justify-center
                                rounded-full bg-slate-950
                                text-white
                                transition-transform duration-300
                                group-hover:rotate-12
                            "
                        >
                            <ArrowIcon className="h-4 w-4" />
                        </span>
                    </Link>

                    <button
                        ref={toggleRef}
                        type="button"
                        onClick={() => setOpen((value) => !value)}
                        aria-expanded={open}
                        aria-controls="menu-movil"
                        aria-label={open ? "Cerrar menú" : "Abrir menú"}
                        className="
                            flex h-11 cursor-pointer
                            items-center gap-3
                            rounded-full
                            border border-white/20
                            bg-white/10
                            px-4 text-white
                            transition-colors
                            hover:bg-white/20
                            focus-visible:outline-2
                            focus-visible:outline-white
                            lg:hidden
                        "
                    >
                        <span className="text-xs font-semibold">
                            {open ? "Cerrar" : "Menú"}
                        </span>

                        <span
                            aria-hidden="true"
                            className="relative block h-5 w-5"
                        >
                            <span
                                className={`
                                    absolute left-0 top-[6px]
                                    h-[1.5px] w-full
                                    rounded-full bg-white
                                    transition-transform duration-300
                                    ${
                                    open
                                        ? "translate-y-[3.5px] rotate-45"
                                        : ""
                                }
                                `}
                            />

                            <span
                                className={`
                                    absolute right-0 top-[13px]
                                    h-[1.5px]
                                    rounded-full bg-white
                                    transition-all duration-300
                                    ${
                                    open
                                        ? "w-full -translate-y-[3.5px] -rotate-45"
                                        : "w-[70%]"
                                }
                                `}
                            />
                        </span>
                    </button>
                </div>

                <div
                    id="menu-movil"
                    inert={!open}
                    aria-hidden={!open}
                    className={`
                        absolute inset-x-0 top-full mt-3
                        origin-top
                        overflow-hidden
                        rounded-[28px]
                        border border-white/20
                        bg-slate-950/90
                        p-3
                        text-white
                        shadow-2xl backdrop-blur-2xl
                        transition-all duration-300
                        ease-[cubic-bezier(0.22,1,0.36,1)]
                        motion-reduce:transition-none
                        lg:hidden
                        ${
                        open
                            ? "visible translate-y-0 scale-100 opacity-100"
                            : "invisible pointer-events-none -translate-y-3 scale-[0.97] opacity-0"
                    }
                    `}
                >
                    <nav aria-label="Navegación móvil">
                        <p
                            className="
                                px-4 pb-3 pt-2
                                text-[10px] font-medium
                                uppercase tracking-[0.2em]
                                text-white/50
                            "
                        >
                            Explora Killa Digital
                        </p>

                        <ul className="space-y-1">
                            {LINKS.map((link, index) => {
                                const active = isActive(link.href);

                                return (
                                    <li key={link.href}>
                                        <Link
                                            href={link.href}
                                            onClick={() => setOpen(false)}
                                            aria-current={
                                                active ? "page" : undefined
                                            }
                                            className={`
                                                group flex
                                                items-center justify-between
                                                gap-4 rounded-2xl
                                                px-4 py-4
                                                transition-all duration-300
                                                focus-visible:outline-2
                                                focus-visible:outline-white
                                                ${
                                                active
                                                    ? "bg-white text-slate-950"
                                                    : "text-white/80 hover:bg-white/10 hover:text-white"
                                            }
                                            `}
                                        >
                                            <span className="flex items-center gap-4">
                                                <span
                                                    className={`
                                                        text-[11px]
                                                        font-medium tabular-nums
                                                        ${
                                                        active
                                                            ? "text-slate-400"
                                                            : "text-white/35"
                                                    }
                                                    `}
                                                >
                                                    {String(index + 1).padStart(2, "0")}
                                                </span>

                                                <span
                                                    className="
                                                        text-lg font-semibold
                                                        tracking-tight
                                                    "
                                                >
                                                    {link.label}
                                                </span>
                                            </span>

                                            <ArrowIcon
                                                className="
                                                    h-4 w-4
                                                    transition-transform
                                                    group-hover:-translate-y-0.5
                                                    group-hover:translate-x-0.5
                                                "
                                            />
                                        </Link>
                                    </li>
                                );
                            })}
                        </ul>
                    </nav>

                    <div className="mt-3 border-t border-white/10 pt-3">
                        <Link
                            href="/contacto"
                            onClick={() => setOpen(false)}
                            className="
                                flex items-center justify-between
                                gap-3 rounded-2xl
                                bg-white px-5 py-3
                                font-semibold text-slate-950
                                transition-colors
                                hover:bg-white/90
                                focus-visible:outline-2
                                focus-visible:outline-white
                            "
                        >
                            Iniciar mi proyecto

                            <span
                                className="
                                    flex h-9 w-9
                                    items-center justify-center
                                    rounded-full bg-slate-950
                                    text-white
                                "
                            >
                                <ArrowIcon className="h-4 w-4" />
                            </span>
                        </Link>
                    </div>

                    <p className="py-3 text-center text-xs text-white/40">
                        Diseño. Código. Impacto.
                    </p>
                </div>
            </div>
        </header>
    );
}
