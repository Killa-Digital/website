import type { Metadata } from "next";
import { Suspense, type ReactNode } from "react";
import { AdminShell } from "@/app/components/admin/AdminShell";
import { AuthLoading } from "@/app/components/auth/AuthLoading";
import { requireAdmin } from "@/app/lib/auth/requireAdmin";
import { getPendingRequests } from "@/app/lib/repositories/dashboard.repository";

export const metadata: Metadata = {
    title: "Workspace | Killa Digital",
    robots: { index: false, follow: false },
};

async function ProtectedLayout({ children }: { children: ReactNode }) {
    const admin = await requireAdmin();

    const pendingRequests = await getPendingRequests().catch(() => null);

    return (
        <AdminShell admin={admin} pendingRequests={pendingRequests}>
            {children}
        </AdminShell>
    );
}

export default function PanelLayout({ children }: { children: ReactNode }) {
    return (
        <Suspense fallback={<AuthLoading />}>
            <ProtectedLayout>{children}</ProtectedLayout>
        </Suspense>
    );
}