"use client";

import { useState } from "react";
import { AdminSidebar } from "./AdminSidebar";
import { AdminTopbar } from "./AdminTopbar";
import { logout } from "@/app/lib/auth/actions";

interface AdminShellProps {
    children: React.ReactNode;
    pendingRequests?: number | null;
    admin: {
        user_id: string;
        nombre: string;
        rol: "owner" | "admin";
    };
}

export function AdminShell({ children, admin, pendingRequests = null }: AdminShellProps) {
    const [mobileOpen, setMobileOpen] = useState(false);

    const initials = admin.nombre.trim().split(/\s+/).slice(0, 2).map(word => word.charAt(0)).join("").toUpperCase() || "AD";

    return (
        <div className="relative flex min-h-dvh w-full bg-[#F5F5FA] text-[#211B35]">
            <AdminSidebar
                mobileOpen={mobileOpen}
                onCloseMobile={() => setMobileOpen(false)}
                userName={admin.nombre}
                userInitials={initials}
                pendingRequests={pendingRequests ?? 0}
                onLogout={logout}
            />

            <div className="flex min-w-0 flex-1 flex-col">
                <AdminTopbar
                    onOpenMobileMenu={() => setMobileOpen(true)}
                    userName={admin.nombre}
                    userInitials={initials}
                    userRole={admin.rol}
                />

                <main className="min-w-0 flex-1 px-4 py-6 sm:px-6 sm:py-8 xl:px-10">
                    <div className="mx-auto w-full max-w-[1600px]">
                        {children}
                    </div>
                </main>
            </div>
        </div>
    );
}