"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const LINKS = [
    { href: "/", label: "Inicio" },
    { href: "/servicios", label: "Servicios" },
    { href: "/proyectos", label: "Proyectos" },
    { href: "/contacto", label: "Contacto" },
] as const;

export function Navbar() {
    const pathname = usePathname();
    const [open, setOpen] = useState(false);

    const isActive = (href: string) =>
        href === "/" ? pathname === "/" : pathname.startsWith(href);

    useEffect(() => {
        if (!open) return;
        const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
        window.addEventListener("keydown", onKey);
        return () => window.removeEventListener("keydown", onKey);
    }, [open]);

    const linkBase =
        "font-mono text-xs uppercase tracking-widest transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-white";

    return (
        <header className="fixed inset-x-0 top-0 z-50 border-b border-white/20 bg-slate-950/20 backdrop-blur-sm">
            <div className="px-6 md:px-12">
                <div className="container mx-auto flex h-20 items-center justify-between">
                    <Link
                        href="/"
                        onClick={() => setOpen(false)}
                        className="text-2xl font-extrabold tracking-tight text-white"
                    >
                        Killa<span className="font-light text-white/80">Digital</span>
                    </Link>

                    {/* Escritorio */}
                    <nav aria-label="Principal" className="hidden h-20 divide-x divide-white/20 border-x border-white/20 md:flex">
                        {LINKS.map((l) => (
                            <Link
                                key={l.href}
                                href={l.href}
                                aria-current={isActive(l.href) ? "page" : undefined}
                                className={`${linkBase} flex items-center px-6 ${
                                    isActive(l.href)
                                        ? "bg-white font-bold text-slate-950"
                                        : "text-white/80 hover:bg-white/10 hover:text-white"
                                }`}
                            >
                                {l.label}
                            </Link>
                        ))}
                    </nav>

                    <button
                        type="button"
                        onClick={() => setOpen((v) => !v)}
                        aria-expanded={open}
                        aria-controls="menu-movil"
                        className={`${linkBase} cursor-pointer border border-white/30 px-4 py-2 text-white hover:bg-white/10 md:hidden`}
                    >
                        {open ? "Cerrar" : "Menú"}
                    </button>
                </div>
            </div>

            {open && (
                <nav
                    id="menu-movil"
                    aria-label="Principal"
                    className="border-t border-white/20 bg-slate-950/95 md:hidden"
                >
                    <ul className="divide-y divide-white/20 px-6">
                        {LINKS.map((l) => (
                            <li key={l.href}>
                                <Link
                                    href={l.href}
                                    onClick={() => setOpen(false)}
                                    aria-current={isActive(l.href) ? "page" : undefined}
                                    className={`${linkBase} block py-4 ${
                                        isActive(l.href) ? "font-bold text-white" : "text-white/70"
                                    }`}
                                >
                                    {isActive(l.href) && <span className="mr-3 inline-block h-2 w-2 bg-white" />}
                                    {l.label}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </nav>
            )}
        </header>
    );
}