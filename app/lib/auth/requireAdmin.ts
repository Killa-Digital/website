import "server-only";

import { cache } from "react";
import { redirect } from "next/navigation";
import { createClient } from "@/app/lib/supabase/server";

export const getAdmin = cache(async () => {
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

    return admin;
});

export async function requireAdmin() {
    const admin = await getAdmin();

    if (!admin) redirect("/login");

    return admin;
}