import "server-only";

import { createHmac } from "node:crypto";
import { Ratelimit } from "@upstash/ratelimit";
import { redis } from "./redis";

const namespace = process.env.RATE_LIMIT_NAMESPACE;

if (!namespace) {
    throw new Error("RATE_LIMIT_NAMESPACE no está configurado.");
}

const contactIpLimiter = new Ratelimit({
    redis,
    limiter: Ratelimit.slidingWindow(10, "10 m"),
    prefix: `${namespace}:contact:ip`,
    analytics: false,
    timeout: 3000,
});

const contactEmailLimiter = new Ratelimit({
    redis,
    limiter: Ratelimit.slidingWindow(3, "1 h"),
    prefix: `${namespace}:contact:email`,
    analytics: false,
    timeout: 3000,
});

function hashIdentifier(value: string) {
    const secret = process.env.RATE_LIMIT_HASH_SECRET;

    if (!secret || secret.length < 32) {
        throw new Error("RATE_LIMIT_HASH_SECRET no está configurado correctamente.");
    }

    return createHmac("sha256", secret)
        .update(value)
        .digest("hex");
}

async function checkLimit(limiter: Ratelimit, identifier: string) {
    const result = await limiter.limit(hashIdentifier(identifier));

    if (result.reason === "timeout") {
        throw new Error("El servicio de rate limiting no está disponible.");
    }

    return {
        allowed: result.success,
        remaining: result.remaining,
        reset: result.reset,
        retryAfter: Math.max(1, Math.ceil((result.reset - Date.now()) / 1000)),
    };
}

export function checkContactIp(ip: string) {
    return checkLimit(contactIpLimiter, ip);
}

export function checkContactEmail(email: string) {
    return checkLimit(contactEmailLimiter, email.trim().toLowerCase());
}