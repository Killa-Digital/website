
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const ROUTE_TITLES: Record<string, string> = {
    "/dashboard": "Resumen",
    "/pedidos": "Solicitudes",
    "/clientes": "Clientes",
};

interface AdminTopbarProps {
    onOpenMobileMenu: () => void;
    userName?: string;
    userInitials?: string;
    userRole?: "owner" | "admin";
}

export function AdminTopbar({
                                onOpenMobileMenu,
                                userName = "Administrador",
                                userInitials = "AD",
                                userRole = "admin",
                            }: AdminTopbarProps) {
    const pathname = usePathname();

    const currentRoute = Object.keys(ROUTE_TITLES).find(
        (route) =>
            pathname === route ||
            pathname.startsWith(`${route}/`)
    );

    const title = currentRoute
        ? ROUTE_TITLES[currentRoute]
        : "Panel de control";

    const isNestedRoute =
        currentRoute && pathname !== currentRoute;

    return (
        <div
            className="
                sticky top-0 z-30
                bg-[#F5F5FA]
                px-3 pt-3 sm:px-6
                xl:px-10
            "
        >
            <header
                className="
                    mx-auto flex h-[68px]
                    max-w-[1600px]
                    items-center justify-between
                    gap-4 rounded-[20px]
                    border border-[#E7E5ED]
                    bg-white px-4
                    sm:px-5
                "
            >
                {/* Navegación y breadcrumbs */}

                <div className="flex min-w-0 items-center gap-3">
                    <button
                        type="button"
                        onClick={onOpenMobileMenu}
                        aria-label="Abrir menú administrativo"
                        aria-haspopup="dialog"
                        className="
                            flex h-10 w-10 shrink-0
                            cursor-pointer items-center
                            justify-center rounded-xl
                            bg-violet-50 text-violet-700
                            transition-colors
                            hover:bg-violet-100
                            focus-visible:outline-2
                            focus-visible:outline-violet-500
                            lg:hidden
                        "
                    >
                        <svg
                            aria-hidden="true"
                            className="h-5 w-5"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.8"
                            strokeLinecap="round"
                        >
                            <path d="M4 6h16M4 12h12M4 18h16" />
                        </svg>
                    </button>

                    <nav
                        aria-label="Ruta actual"
                        className="
                            flex min-w-0 items-center
                            gap-2.5 text-sm
                        "
                    >
                        <Link
                            href="/dashboard"
                            className="
                                hidden items-center gap-2
                                text-[#8B849B]
                                transition-colors
                                hover:text-violet-700
                                md:flex
                            "
                        >
                            <span
                                className="
                                    flex h-8 w-8
                                    items-center justify-center
                                    rounded-lg bg-violet-50
                                    text-violet-600
                                "
                            >
                                <svg
                                    aria-hidden="true"
                                    className="h-4 w-4"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="1.8"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                >
                                    <rect x="3" y="3" width="18" height="18" rx="4" />
                                    <path d="M3 10h18M10 10v11" />
                                </svg>
                            </span>

                            Workspace
                        </Link>

                        <svg
                            aria-hidden="true"
                            className="
                                hidden h-3.5 w-3.5
                                shrink-0 text-slate-300
                                md:block
                            "
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.8"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        >
                            <path d="m9 6 6 6-6 6" />
                        </svg>

                        {isNestedRoute && currentRoute ? (
                            <>
                                <Link
                                    href={currentRoute}
                                    className="
                                        truncate text-[#787187]
                                        hover:text-violet-700
                                    "
                                >
                                    {title}
                                </Link>

                                <span className="text-slate-300">
                                    /
                                </span>

                                <span
                                    aria-current="page"
                                    className="
                                        truncate font-semibold
                                        text-[#211B35]
                                    "
                                >
                                    Detalles
                                </span>
                            </>
                        ) : (
                            <span
                                aria-current="page"
                                className="
                                    truncate font-semibold
                                    text-[#211B35]
                                "
                            >
                                {title}
                            </span>
                        )}
                    </nav>
                </div>
                <div className="flex shrink-0 items-center gap-3">
                    <span className="hidden items-center gap-1.5 rounded-full bg-violet-50 px-3 py-1.5 text-[10px] font-semibold text-violet-700 lg:inline-flex">
                        {userRole === "owner" ? "Propietario" : "Administrador"}
                    </span>

                    <div className="hidden h-7 w-px bg-[#E7E5ED] sm:block" />

                    <div className="flex items-center gap-3">
                        <div className="hidden text-right sm:block">
                            <p className="text-xs font-semibold text-[#211B35]">
                                {userName}
                            </p>

                            <p className="mt-1 text-[10px] text-[#8B849B]">
                                Killa Digital
                            </p>
                        </div>

                        <div
                            className="
                                flex h-10 w-10
                                items-center justify-center
                                rounded-full bg-[#19152C]
                                text-xs font-bold text-white
                            "
                        >
                            {userInitials}
                        </div>
                    </div>
                </div>
            </header>
        </div>
    );
}
