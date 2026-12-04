import { NextResponse } from "next/server";
import { publicSolicitudSchema } from "@/app/lib/validations/solicitudes.schema";
import { createSolicitud, ServicioNoDisponibleError, SolicitudDuplicadaError } from "@/app/lib/repositories/solicitudes.repository";
import { verifyTurnstile } from "@/app/lib/security/turnstile";
import { checkContactIp, checkContactEmail } from "@/app/lib/security/rateLimit";
import { getRequestIp } from "@/app/lib/security/requestIp";

const MAX_BODY_SIZE = 20_000;

export const runtime = "nodejs";

function tooManyRequests(message: string, retryAfter: number) {
    return NextResponse.json({
        error: message,
        retryAfter,
    }, {
        status: 429,
        headers: {
            "Retry-After": String(retryAfter),
            "Cache-Control": "no-store",
        },
    });
}

function securityUnavailable() {
    return NextResponse.json({
        error: "El servicio no está disponible temporalmente. Inténtalo nuevamente en unos minutos.",
    }, {
        status: 503,
        headers: {
            "Retry-After": "30",
            "Cache-Control": "no-store",
        },
    });
}

class BodyTooLargeError extends Error {}

async function readBody(request: Request): Promise<unknown> {
    if (!request.body) throw new Error("Empty body");

    const reader = request.body.getReader();
    const decoder = new TextDecoder("utf-8", { fatal: true });
    let size = 0;
    let body = "";

    try {
        while (true) {
            const { done, value } = await reader.read();

            if (done) break;

            size += value.byteLength;

            if (size > MAX_BODY_SIZE) {
                await reader.cancel().catch(() => undefined);
                throw new BodyTooLargeError();
            }

            body += decoder.decode(value, { stream: true });
        }

        body += decoder.decode();

        return JSON.parse(body);
    } finally {
        reader.releaseLock();
    }
}

export async function POST(request: Request) {
    try {
        const ip = getRequestIp(request);
        const limit = await checkContactIp(ip);

        if (!limit.allowed) {
            return tooManyRequests(
                "Has realizado demasiados intentos. Espera unos minutos antes de volver a intentarlo.",
                limit.retryAfter
            );
        }
    } catch {
        console.error("[POST /api/pedidos] Rate limit IP no disponible");
        return securityUnavailable();
    }

    const contentType = request.headers.get("content-type") ?? "";

    if (contentType.split(";")[0].trim().toLowerCase() !== "application/json") {
        return NextResponse.json({ error: "Formato de solicitud no admitido." }, { status: 415 });
    }

    const contentLength = Number(request.headers.get("content-length") ?? 0);

    if (contentLength > MAX_BODY_SIZE) {
        return NextResponse.json({ error: "La solicitud supera el tamaño permitido." }, { status: 413 });
    }

    let body: unknown;

    try {
        body = await readBody(request);
    } catch (error) {
        if (error instanceof BodyTooLargeError) {
            return NextResponse.json({ error: "La solicitud supera el tamaño permitido." }, { status: 413 });
        }

        return NextResponse.json({ error: "La solicitud contiene datos inválidos." }, { status: 400 });
    }

    const result = publicSolicitudSchema.safeParse(body);

    if (!result.success) {
        return NextResponse.json({
            error: "Revisa los datos ingresados y completa la verificación de seguridad.",
            fields: result.error.flatten().fieldErrors,
        }, { status: 400 });
    }

    const { turnstileToken, ...solicitud } = result.data;

    try {
        const verified = await verifyTurnstile(turnstileToken);

        if (!verified) {
            return NextResponse.json({
                error: "La verificación de seguridad ha expirado o no es válida. Inténtalo nuevamente.",
            }, { status: 403 });
        }
    } catch {
        console.error("[POST /api/pedidos] Error de verificación");
        return securityUnavailable();
    }

    try {
        const limit = await checkContactEmail(solicitud.correo);

        if (!limit.allowed) {
            return tooManyRequests(
                "Se ha alcanzado el límite de solicitudes para este correo. Inténtalo más tarde.",
                limit.retryAfter
            );
        }
    } catch {
        console.error("[POST /api/pedidos] Rate limit email no disponible");
        return securityUnavailable();
    }

    try {
        await createSolicitud(solicitud);

        return NextResponse.json({
            success: true,
            message: "Solicitud registrada correctamente.",
        }, { status: 201 });
    } catch (error) {
        if (error instanceof SolicitudDuplicadaError) {
            return NextResponse.json({
                error: error.message,
                code: "DUPLICATE_REQUEST",
            }, { status: 409 });
        }

        if (error instanceof ServicioNoDisponibleError) {
            return NextResponse.json({ error: error.message }, { status: 400 });
        }

        console.error("[POST /api/pedidos] Error al registrar solicitud");

        return NextResponse.json({
            error: "No pudimos registrar tu solicitud. Inténtalo nuevamente.",
        }, { status: 500 });
    }
}