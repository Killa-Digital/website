import type { Metadata } from "next";
import { Suspense } from "react";
import { redirect } from "next/navigation";
import { AuthShell } from "@/app/components/auth/AuthShell";
import { AuthLoading } from "@/app/components/auth/AuthLoading";
import { MfaForm } from "@/app/components/auth/MfaForm";
import { getAdminSession } from "@/app/lib/auth/requireAdmin";
import { createClient } from "@/app/lib/supabase/server";
import { logout } from "@/app/lib/auth/actions";

export const metadata: Metadata = {
    title: "Verificación de seguridad | Killa Digital",
    robots: { index: false, follow: false },
};

async function MfaContent() {
    const session = await getAdminSession();

    if (!session) redirect("/login");
    if (session.aal === "aal2") redirect("/dashboard");

    const supabase = await createClient();
    const { data, error } = await supabase.auth.mfa.listFactors();

    if (error || !data) {
        return (
            <AuthShell mode="mfa" title="Verificación no disponible." description="No pudimos consultar tus autenticadores. Recarga la página o vuelve a iniciar sesión.">
                <form action={logout}>
                    <button type="submit" className="w-full cursor-pointer rounded-full bg-violet-600 px-6 py-4 text-sm font-semibold text-white hover:bg-violet-700">
                        Cerrar sesión
                    </button>
                </form>
            </AuthShell>
        );
    }

    const factors = data.totp
        .filter(factor => factor.status === "verified")
        .map((factor, index) => ({
            id: factor.id,
            name: factor.friendly_name || `Autenticador ${index + 1}`,
        }));

    const isEnrollment = factors.length === 0;

    return (
        <AuthShell
            mode="mfa"
            title={isEnrollment ? "Protege tu cuenta." : "Verifica tu identidad."}
            description={isEnrollment ? "Activa la autenticación de dos factores para proteger tu espacio de trabajo." : "Completa el segundo paso de seguridad para acceder a Killa Digital Workspace."}
        >
            <MfaForm factors={factors} />
        </AuthShell>
    );
}

export default function MfaPage() {
    return (
        <Suspense fallback={<AuthLoading />}>
            <MfaContent />
        </Suspense>
    );
}