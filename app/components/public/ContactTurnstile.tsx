"use client";

import { Turnstile } from "@marsidev/react-turnstile";

interface ContactTurnstileProps {
    onVerified: (token: string) => void;
    onInvalid: () => void;
    resetKey: number;
}

export function ContactTurnstile({ onVerified, onInvalid, resetKey }: ContactTurnstileProps) {
    const siteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;

    if (!siteKey) {
        return (
            <p role="alert" className="rounded-xl bg-red-50 p-3 text-xs text-red-700">
                La verificación de seguridad no está disponible.
            </p>
        );
    }

    return (
        <div className="min-w-0 space-y-2">
            <div className="flex min-w-0 justify-start">
                <Turnstile
                    key={resetKey}
                    siteKey={siteKey}
                    onSuccess={onVerified}
                    onExpire={onInvalid}
                    onError={errorCode => {
                        console.error("[Turnstile]", errorCode);
                        onInvalid();
                    }}
                    options={{
                        theme: "light",
                        size: "flexible",
                        action: "contact",
                        appearance: "always",
                        refreshExpired: "auto",
                    }}
                />
            </div>

            <p className="text-[11px] leading-relaxed text-slate-500">
                Protegemos este formulario contra envíos automatizados.
            </p>
        </div>
    );
}