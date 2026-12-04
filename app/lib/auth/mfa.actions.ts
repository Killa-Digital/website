"use server";

import { z } from "zod";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { createClient } from "@/app/lib/supabase/server";
import { getAdminSession } from "@/app/lib/auth/requireAdmin";
import { checkMfaEnroll, checkMfaVerify } from "@/app/lib/security/rateLimit";

const verificationSchema = z.strictObject({
    factorId: z.uuid(),
    code: z.string().regex(/^\d{6}$/),
});

async function getMfaClient() {
    const session = await getAdminSession();

    if (!session) redirect("/login");
    if (session.aal === "aal2") redirect("/dashboard");

    return {
        supabase: await createClient(),
        userId: session.admin.user_id,
    };
}

export async function enrollMfaAction() {
    const { supabase, userId } = await getMfaClient();

    try {
        const limit = await checkMfaEnroll(userId);

        if (!limit.allowed) {
            return {
                success: false as const,
                error: "Demasiados intentos de configuración. Inténtalo más tarde.",
            };
        }
    } catch {
        console.error("[auth:mfa:enroll] Rate limit no disponible");

        return {
            success: false as const,
            error: "El servicio de seguridad no está disponible temporalmente.",
        };
    }

    const { data: factors, error: factorsError } = await supabase.auth.mfa.listFactors();

    if (factorsError) {
        return { success: false as const, error: "No pudimos consultar tus autenticadores." };
    }

    if (factors.all.some(factor => factor.status === "verified")) {
        return { success: false as const, error: "Ya tienes un autenticador configurado. Recarga la página." };
    }

    for (const factor of factors.all) {
        if (factor.factor_type === "totp" && factor.status === "unverified") {
            const { error } = await supabase.auth.mfa.unenroll({ factorId: factor.id });

            if (error) {
                return { success: false as const, error: "No pudimos reiniciar la configuración." };
            }
        }
    }

    const { data, error } = await supabase.auth.mfa.enroll({
        factorType: "totp",
        friendlyName: "Killa Digital Workspace",
        issuer: "Killa Digital",
    });

    if (error || !data) {
        return { success: false as const, error: "No pudimos configurar tu autenticador." };
    }

    return {
        success: true as const,
        factorId: data.id,
        qrCode: data.totp.qr_code,
        secret: data.totp.secret,
    };
}

export async function verifyMfaAction(input: unknown) {
    const { supabase, userId } = await getMfaClient();

    try {
        const limit = await checkMfaVerify(userId);

        if (!limit.allowed) {
            return {
                success: false as const,
                error: "Demasiados intentos de verificación. Inténtalo nuevamente en unos minutos.",
            };
        }
    } catch {
        console.error("[auth:mfa:verify] Rate limit no disponible");

        return {
            success: false as const,
            error: "El servicio de seguridad no está disponible temporalmente.",
        };
    }

    const result = verificationSchema.safeParse(input);

    if (!result.success) {
        return { success: false as const, error: "Introduce un código válido de seis dígitos." };
    }

    const { data: factors, error: factorsError } = await supabase.auth.mfa.listFactors();

    if (factorsError) {
        return { success: false as const, error: "No pudimos consultar tus autenticadores." };
    }

    const hasVerifiedFactor = factors.all.some(factor => factor.status === "verified");
    const factor = factors.all.find(item => item.id === result.data.factorId && item.factor_type === "totp");

    if (!factor || (hasVerifiedFactor && factor.status !== "verified")) {
        return { success: false as const, error: "El autenticador seleccionado no está disponible." };
    }

    const { error } = await supabase.auth.mfa.challengeAndVerify(result.data);

    if (error) {
        return { success: false as const, error: "Código incorrecto, expirado o demasiados intentos. Inténtalo nuevamente." };
    }

    revalidatePath("/", "layout");
    redirect("/dashboard");
}