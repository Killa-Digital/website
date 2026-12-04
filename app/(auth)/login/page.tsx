import type { Metadata } from "next";
import { Suspense } from "react";
import { redirect } from "next/navigation";
import { LoginForm } from "@/app/components/auth/LoginForm";
import { AuthShell } from "@/app/components/auth/AuthShell";
import { AuthLoading } from "@/app/components/auth/AuthLoading";
import { getAdminSession } from "@/app/lib/auth/requireAdmin";

export const metadata: Metadata = {
    title: "Iniciar sesión | Killa Digital",
    robots: { index: false, follow: false },
};

async function LoginContent() {
    const session = await getAdminSession();

    if (session) {
        redirect(session.aal === "aal2" ? "/dashboard" : "/mfa");
    }

    return (
        <AuthShell title="Bienvenido de nuevo." description="Ingresa tus credenciales para acceder a tu espacio de trabajo.">
            <LoginForm />
        </AuthShell>
    );
}

export default function LoginPage() {
    return (
        <Suspense fallback={<AuthLoading />}>
            <LoginContent />
        </Suspense>
    );
}