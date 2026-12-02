"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { createClient } from "@/app/lib/supabase/server";

type LoginState = { error: string };

export async function login(_previousState: LoginState, formData: FormData): Promise<LoginState> {
    const email = String(formData.get("email") ?? "").trim().toLowerCase();
    const password = String(formData.get("password") ?? "");

    if (!email || !password) {
        return { error: "Completa todos los campos." };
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
        return { error: "No tienes autorización para acceder al panel." };
    }

    revalidatePath("/", "layout");
    redirect("/dashboard");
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