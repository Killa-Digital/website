"use server";

import { z } from "zod";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { createClient } from "@/app/lib/supabase/server";
import { checkLoginIp, checkLoginEmail } from "@/app/lib/security/rateLimit";
import { getActionIp } from "@/app/lib/security/requestIp";

type LoginState = { error: string };

const loginSchema = z.object({
    email: z.string().trim().toLowerCase().max(254).pipe(z.email()),
    password: z.string().min(1).max(1024),
});

export async function login(_previousState: LoginState, formData: FormData): Promise<LoginState> {
    try {
        const ip = await getActionIp();
        const ipLimit = await checkLoginIp(ip);

        if (!ipLimit.allowed) {
            return { error: "Demasiados intentos de acceso. Inténtalo nuevamente en unos minutos." };
        }
    } catch {
        console.error("[auth:login] Rate limit IP no disponible");
        return { error: "El servicio de autenticación no está disponible temporalmente." };
    }

    const parsed = loginSchema.safeParse({
        email: formData.get("email"),
        password: formData.get("password"),
    });

    if (!parsed.success) {
        return { error: "Introduce un correo y una contraseña válidos." };
    }

    const { email, password } = parsed.data;

    try {
        const emailLimit = await checkLoginEmail(email);

        if (!emailLimit.allowed) {
            return { error: "Demasiados intentos de acceso. Inténtalo nuevamente en unos minutos." };
        }
    } catch {
        console.error("[auth:login] Rate limit email no disponible");
        return { error: "El servicio de autenticación no está disponible temporalmente." };
    }

    const supabase = await createClient();
    const { data, error } = await supabase.auth.signInWithPassword({ email, password });

    if (error || !data.user) {
        return { error: "El correo o la contraseña son incorrectos." };
    }

    const { data: admin, error: adminError } = await supabase
        .from("administradores")
        .select("user_id, activo")
        .eq("user_id", data.user.id)
        .eq("activo", true)
        .maybeSingle();

    if (adminError || !admin) {
        await supabase.auth.signOut({ scope: "local" });
        return { error: "El correo o la contraseña son incorrectos." };
    }

    revalidatePath("/", "layout");
    redirect("/mfa");
}

export async function logout() {
    const supabase = await createClient();
    const { error } = await supabase.auth.signOut({ scope: "local" });

    if (error) {
        throw new Error("No se pudo cerrar la sesión.");
    }

    revalidatePath("/", "layout");
    redirect("/login");
}