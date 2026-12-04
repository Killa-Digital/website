import "server-only";

import { cache } from "react";
import { redirect } from "next/navigation";
import { createClient } from "@/app/lib/supabase/server";

export const getAdminSession = cache(async () => {
    const supabase = await createClient();
    const { data: claimsData, error: authError } = await supabase.auth.getClaims();

    if (authError || !claimsData?.claims?.sub) return null;

    const { data: admin, error } = await supabase
        .from("administradores")
        .select("user_id, nombre, rol, activo")
        .eq("user_id", claimsData.claims.sub)
        .eq("activo", true)
        .maybeSingle();

    if (error || !admin) return null;

    return {
        admin,
        aal: claimsData.claims.aal === "aal2" ? "aal2" as const : "aal1" as const,
    };
});

export const getAdmin = cache(async () => {
    const session = await getAdminSession();

    if (!session || session.aal !== "aal2") return null;

    return session.admin;
});

export async function requireAdmin() {
    const session = await getAdminSession();

    if (!session) redirect("/login");
    if (session.aal !== "aal2") redirect("/mfa");

    return session.admin;
}