
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type ReactNode } from "react";

type IconName =
    | "dashboard"
    | "requests"
    | "clients"
    | "globe"
    | "arrow"
    | "logout"
    | "close"
    | "building"
    | "activity";

function Icon({
                  name,
                  className = "h-5 w-5",
              }: {
    name: IconName;
    className?: string;
}) {
    const paths: Record<IconName, ReactNode> = {
        dashboard: (
            <>
                <rect x="3" y="3" width="7" height="9" rx="2" />
                <rect x="14" y="3" width="7" height="5" rx="2" />
                <rect x="14" y="12" width="7" height="9" rx="2" />
                <rect x="3" y="16" width="7" height="5" rx="2" />
            </>
        ),
        requests: (
            <>
                <path d="M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2" />
                <rect x="9" y="3" width="6" height="4" rx="1.5" />
                <path d="M9 12h6M9 16h4" />
            </>
        ),
        clients: (
            <>
                <circle cx="9" cy="7" r="4" />
                <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                <path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
            </>
        ),
        activity: (
            <>
                <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
                    <path d="M3 12a9 9 0 1 0 9-9 9 9 0 0 0-6.7 3L3 9M3 3v6h6M12 7v5l3 2" />
                </svg>
            </>
        ),
        globe: (
            <>
                <circle cx="12" cy="12" r="9" />
                <ellipse cx="12" cy="12" rx="4" ry="9" />
                <path d="M3 12h18" />
            </>
        ),
        arrow: (
            <path d="M7 17 17 7M7 7h10v10" />
        ),
        logout: (
            <>
                <path d="M10 17l5-5-5-5M15 12H3" />
                <path d="M12 3h7a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-7" />
            </>
        ),
        close: (
            <path d="m6 6 12 12M18 6 6 18" />
        ),
        building: (
            <>
                <rect x="5" y="3" width="14" height="18" rx="2" />
                <path d="M9 7h1M14 7h1M9 11h1M14 11h1M9 15h1M14 15h1M10 21v-3h4v3" />
            </>
        ),
    };

    return (
        <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.65"
            strokeLinecap="round"
            strokeLinejoin="round"
            className={className}
        >
            {paths[name]}
        </svg>
    );
}

type NavItem = {
    label: string;
    href: string;
    icon: IconName;
    badge?: number;
};

const NAV_GROUPS: {
    title: string;
    items: NavItem[];
}[] = [
    {
        title: "General",
        items: [
            {
                label: "Resumen",
                href: "/dashboard",
                icon: "dashboard",
            },
        ],
    },
    {
        title: "Gestión comercial",
        items: [
            {
                label: "Solicitudes",
                href: "/pedidos",
                icon: "requests",
            },
            {
                label: "Clientes",
                href: "/clientes",
                icon: "clients",
            },
        ],
    },
    {
        title: "Seguridad",
        items: [
            {
                label: "Actividad",
                href: "/actividad",
                icon: "activity",
            },
        ],
    },
];

interface AdminSidebarProps {
    mobileOpen: boolean;
    onCloseMobile: () => void;

    pendingRequests?: number;

    userName?: string;
    userInitials?: string;

    onLogout?: () => void | Promise<void>;
}

export function AdminSidebar({
                                 mobileOpen,
                                 onCloseMobile,
                                 pendingRequests = 0,
                                 userName = "Administrador",
                                 userInitials = "AD",
                                 onLogout,
                             }: AdminSidebarProps) {
    const pathname = usePathname();

    const [loggingOut, setLoggingOut] = useState(false);
    const [logoutError, setLogoutError] = useState("");

    const handleLogout = async () => {
        if (!onLogout || loggingOut) return;

        setLoggingOut(true);
        setLogoutError("");

        try {
            await onLogout();
        } catch {
            setLogoutError("No se pudo cerrar la sesión. Inténtalo nuevamente.");
        } finally {
            setLoggingOut(false);
        }
    };

    const dialogRef = useRef<HTMLDialogElement>(null);

    useEffect(() => {
        const dialog = dialogRef.current;

        if (!dialog) return;

        if (mobileOpen && !dialog.open) {
            dialog.showModal();
        } else if (!mobileOpen && dialog.open) {
            dialog.close();
        }
    }, [mobileOpen]);

    useEffect(() => {
        const media = window.matchMedia("(min-width: 1024px)");

        const handleChange = () => {
            if (media.matches) {
                dialogRef.current?.close();
            }
        };

        media.addEventListener("change", handleChange);

        return () => {
            media.removeEventListener("change", handleChange);
        };
    }, []);

    const sidebarContent = (
        <div
            className="
                relative isolate flex h-full min-h-0
                flex-col overflow-hidden
                rounded-[24px] bg-[#19152C]
                text-white
            "
        >
            <div
                aria-hidden="true"
                className="
                    pointer-events-none absolute
                    -right-20 -top-24 -z-10
                    h-56 w-56 rotate-12
                    rounded-[38%] bg-violet-500/10
                "
            />

            <div className="flex items-center justify-between px-5 pb-6 pt-7">
                <Link
                    href="/dashboard"
                    onClick={onCloseMobile}
                    className="flex items-center gap-3"
                >
                    <span
                        className="
                            flex h-10 w-10 shrink-0
                            items-center justify-center
                            rounded-[13px] bg-violet-600
                            text-2xl font-bold
                            tracking-tighter text-white
                        "
                    >
                        k.
                    </span>

                    <span>
                        <span
                            className="
                                block text-[23px] font-bold
                                leading-none tracking-[-0.065em]
                            "
                        >
                            killa
                            <span className="font-light">
                                digital.
                            </span>
                        </span>

                        <span
                            className="
                                mt-1.5 block text-[9px]
                                font-medium uppercase
                                tracking-[0.2em] text-violet-200/50
                            "
                        >
                            Workspace
                        </span>
                    </span>
                </Link>

                <button
                    type="button"
                    onClick={onCloseMobile}
                    aria-label="Cerrar menú"
                    className="
                        cursor-pointer rounded-lg
                        p-2 text-white/50
                        hover:bg-white/10 hover:text-white
                        lg:hidden
                    "
                >
                    <Icon name="close" />
                </button>
            </div>

            <div className="px-4">
                <div
                    className="
                        flex items-center gap-3
                        rounded-2xl
                        border border-white/[0.07]
                        bg-white/[0.04] p-3
                    "
                >
                    <span
                        className="
                            flex h-10 w-10 shrink-0
                            items-center justify-center
                            rounded-xl bg-violet-400/10
                            text-violet-300
                        "
                    >
                        <Icon name="building" />
                    </span>

                    <div className="min-w-0">
                        <p className="truncate text-sm font-semibold">
                            Killa Digital
                        </p>

                        <p className="mt-0.5 text-[11px] text-white/40">
                            Espacio de trabajo
                        </p>
                    </div>
                </div>
            </div>

            <div
                className="
                    min-h-0 flex-1 overflow-y-auto
                    px-4 py-7
                    overscroll-contain
                "
            >
                <nav
                    aria-label="Navegación administrativa"
                    className="space-y-7"
                >
                    {NAV_GROUPS.map((group) => (
                        <div key={group.title}>
                            <p
                                className="
                                    mb-3 px-3 text-[10px]
                                    font-semibold uppercase
                                    tracking-[0.15em]
                                    text-[#9189AB]
                                "
                            >
                                {group.title}
                            </p>

                            <div className="space-y-1.5">
                                {group.items.map((item) => {
                                    const active =
                                        pathname === item.href ||
                                        pathname.startsWith(
                                            `${item.href}/`
                                        );

                                    const badge =
                                        item.href === "/pedidos"
                                            ? pendingRequests
                                            : item.badge;

                                    return (
                                        <Link
                                            key={item.href}
                                            href={item.href}
                                            onClick={onCloseMobile}
                                            aria-current={
                                                active
                                                    ? "page"
                                                    : undefined
                                            }
                                            className={`
                                                group relative flex
                                                items-center justify-between
                                                gap-3 rounded-xl
                                                px-3.5 py-3
                                                text-sm font-medium
                                                transition-colors duration-200
                                                focus-visible:outline-2
                                                focus-visible:outline-violet-300
                                                ${
                                                active
                                                    ? "bg-violet-600 text-white"
                                                    : "text-[#B6B0C8] hover:bg-white/[0.06] hover:text-white"
                                            }
                                            `}
                                        >
                                            <span className="flex min-w-0 items-center gap-3">
                                                <Icon
                                                    name={item.icon}
                                                    className={`
                                                        h-[19px] w-[19px]
                                                        shrink-0
                                                        ${
                                                        active
                                                            ? "text-white"
                                                            : "text-[#9189AB] group-hover:text-violet-300"
                                                    }
                                                    `}
                                                />

                                                <span className="truncate">
                                                    {item.label}
                                                </span>
                                            </span>

                                            {!!badge && badge > 0 && (
                                                <span
                                                    className={`
                                                        rounded-lg px-2 py-0.5
                                                        text-[10px] font-semibold
                                                        tabular-nums
                                                        ${
                                                        active
                                                            ? "bg-white/20 text-white"
                                                            : "bg-violet-400/10 text-violet-300"
                                                    }
                                                    `}
                                                >
                                                    {badge > 99
                                                        ? "99+"
                                                        : badge}
                                                </span>
                                            )}

                                            {active && (
                                                <span
                                                    aria-hidden="true"
                                                    className="
                                                        absolute -left-4
                                                        top-1/2 h-5 w-[3px]
                                                        -translate-y-1/2
                                                        rounded-r-full
                                                        bg-violet-300
                                                    "
                                                />
                                            )}
                                        </Link>
                                    );
                                })}
                            </div>
                        </div>
                    ))}
                </nav>
            </div>

            <div className="px-4 pb-4">
                <div className="mb-3 border-t border-white/[0.07] pt-4">
                    <Link
                        href="/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="
                            group flex items-center
                            justify-between gap-3
                            rounded-xl px-3 py-3
                            text-xs font-medium
                            text-[#A5A0BA]
                            transition-colors
                            hover:bg-white/[0.06]
                            hover:text-white
                        "
                    >
                        <span className="flex items-center gap-3">
                            <Icon
                                name="globe"
                                className="h-[18px] w-[18px]"
                            />

                            Ver web pública
                        </span>

                        <Icon
                            name="arrow"
                            className="
                                h-4 w-4
                                transition-transform
                                group-hover:translate-x-0.5
                                group-hover:-translate-y-0.5
                            "
                        />
                    </Link>

                    {onLogout && (
                        <>
                            <button type="button" onClick={handleLogout} disabled={loggingOut} className="flex w-full cursor-pointer items-center gap-3 rounded-xl px-3 py-3 text-xs font-medium text-rose-300/80 transition-colors hover:bg-rose-500/10 hover:text-rose-300 disabled:opacity-50">
                                <Icon name="logout" className="h-[18px] w-[18px]" />
                                {loggingOut ? "Cerrando sesión..." : "Cerrar sesión"}
                            </button>

                            {logoutError && (
                                <p role="alert" className="px-3 py-2 text-xs text-rose-300">{logoutError}</p>
                            )}
                        </>
                    )}
                </div>
                <div
                    className="
                        flex items-center gap-3
                        rounded-2xl border
                        border-white/[0.07]
                        bg-white/[0.04] p-3
                    "
                >
                    <span
                        className="
                            flex h-10 w-10 shrink-0
                            items-center justify-center
                            rounded-full
                            bg-violet-500/20
                            text-xs font-bold
                            text-violet-200
                        "
                    >
                        {userInitials}
                    </span>

                    <div className="min-w-0">
                        <p className="truncate text-xs font-semibold">
                            {userName}
                        </p>

                        <p className="mt-1 text-[10px] text-white/40">
                            Killa Digital
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );

    return (
        <>
            <aside
                className="
                    hidden w-[270px] shrink-0
                    p-3 pr-0 lg:block
                    xl:w-[280px]
                "
            >
                <div className="sticky top-3 h-[calc(100dvh-24px)]">
                    {sidebarContent}
                </div>
            </aside>

            {/* Sidebar móvil */}

            <dialog
                ref={dialogRef}
                aria-label="Menú administrativo"
                onClose={onCloseMobile}
                onClick={(event) => {
                    if (event.target === event.currentTarget) {
                        onCloseMobile();
                    }
                }}
                className="
                    fixed inset-0 m-0
                    h-dvh max-h-none
                    w-[min(290px,85vw)] max-w-none
                    overflow-visible bg-transparent p-3
                    backdrop:bg-slate-950/60
                    lg:hidden
                "
            >
                {sidebarContent}
            </dialog>
        </>
    );
}
