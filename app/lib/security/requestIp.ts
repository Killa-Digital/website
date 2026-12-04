import "server-only";

import { isIP } from "node:net";

export function getRequestIp(request: Request): string {
    const header = process.env.RATE_LIMIT_IP_HEADER;

    if (header === "local") {
        if (process.env.NODE_ENV !== "development") {
            throw new Error("La configuración local de IP no está permitida en producción.");
        }

        return "127.0.0.1";
    }

    if (!header) {
        throw new Error("No se ha configurado la cabecera de IP confiable.");
    }

    const value = request.headers.get(header)?.trim();

    if (!value || !isIP(value)) {
        throw new Error("No se pudo determinar una dirección IP confiable.");
    }

    return value.toLowerCase();
}