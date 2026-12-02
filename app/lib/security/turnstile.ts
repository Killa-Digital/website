import "server-only";

import { z } from "zod";

const responseSchema = z.object({
    success: z.boolean(),
    hostname: z.string().optional(),
    action: z.string().optional(),
    "error-codes": z.array(z.string()).optional(),
});

export async function verifyTurnstile(token: string): Promise<boolean> {
    const secret = process.env.TURNSTILE_SECRET_KEY;
    const allowedHostnames = (process.env.TURNSTILE_ALLOWED_HOSTNAMES ?? "")
        .split(",").map(host => host.trim().toLowerCase()).filter(Boolean);

    if (!secret || allowedHostnames.length === 0) {
        throw new Error("La configuración de Turnstile está incompleta.");
    }

    const testingSecret = "1x0000000000000000000000000000000AA";
    const isTesting = process.env.NODE_ENV === "development" && secret === testingSecret;

    if (secret === testingSecret && !isTesting) {
        throw new Error("No se permite utilizar claves de prueba fuera del entorno de desarrollo.");
    }

    const response = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            secret,
            response: token,
        }),
        cache: "no-store",
        signal: AbortSignal.timeout(8000),
    });

    if (!response.ok) {
        throw new Error("El servicio de verificación no está disponible.");
    }

    const parsed = responseSchema.safeParse(await response.json());

    if (!parsed.success) {
        throw new Error("Respuesta de verificación inválida.");
    }

    const result = parsed.data;

    if (!result.success) return false;
    if (isTesting) return true;

    return result.action === "contact" &&
        allowedHostnames.includes(result.hostname?.toLowerCase() ?? "");
}