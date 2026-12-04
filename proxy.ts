import type { NextRequest } from "next/server";
import { updateSession } from "@/app/lib/supabase/proxy";

export async function proxy(request: NextRequest) {
    return updateSession(request);
}

export const config = {
    matcher: [
        "/dashboard/:path*",
        "/pedidos/:path*",
        "/clientes/:path*",
        "/actividad/:path*",
        "/login",
        "/mfa",
        "/api/admin/:path*",
    ],
};