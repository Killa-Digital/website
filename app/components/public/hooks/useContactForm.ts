"use client";

import { useRef, useState, type FormEvent } from "react";
import { useSearchParams } from "next/navigation";
import { SERVICES, type ServiceId, type ContactPayload } from "@/app/types/solicitudes.types";

export { SERVICES };
export type { ServiceId, ContactPayload };

type SubmitStatus =
    | "idle"
    | "loading"
    | "success"
    | "error";

export function useContactProject(): { project: string; initialService: ServiceId | "" } {
    const searchParams = useSearchParams();

    const project = (searchParams.get("proyecto") ?? "").trim().toLowerCase();

    const service = SERVICES.find(item =>
        item.aliases.some(alias => alias === project)
    );

    return { project, initialService: service?.id ?? "" };
}

export function useContactForm(initialService: ServiceId | "" = "") {
    const [turnstileToken, setTurnstileToken] = useState("");
    const [turnstileResetKey, setTurnstileResetKey] = useState(0);

    const [selected, setSelected] =
        useState<ServiceId | "">(initialService);

    const [status, setStatus] =
        useState<SubmitStatus>("idle");

    const [error, setError] = useState("");

    const submittingRef = useRef(false);

    const loading = status === "loading";

    const resetTurnstile = () => {
        setTurnstileToken("");
        setTurnstileResetKey(prev => prev + 1);
    };

    const handleSubmit = async (
        event: FormEvent<HTMLFormElement>
    ) => {
        event.preventDefault();

        if (!turnstileToken) {
            setError("Completa la verificación de seguridad antes de continuar.");
            setStatus("error");
            return;
        }

        if (submittingRef.current) return;

        const formData = new FormData(event.currentTarget);

        if (!selected) {
            setError("Selecciona el tipo de proyecto.");
            setStatus("error");
            return;
        }

        const payload: ContactPayload = {
            cliente: String(
                formData.get("cliente") ?? ""
            ).trim(),

            correo: String(
                formData.get("correo") ?? ""
            ).trim(),

            telefono: String(
                formData.get("telefono") ?? ""
            ).trim(),

            tipo: selected,

            detalles: String(
                formData.get("detalles") ?? ""
            ).trim(),
        };

        if (
            !payload.cliente ||
            !payload.correo ||
            !payload.telefono ||
            !payload.detalles
        ) {
            setError(
                "Completa todos los campos requeridos."
            );
            setStatus("error");
            return;
        }

        submittingRef.current = true;
        setStatus("loading");
        setError("");

        try {
            const response = await fetch("/api/pedidos", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    ...payload,
                    turnstileToken,
                }),
            });

            if (!response.ok) {
                const result = await response.json().catch(() => null);

                if (response.status === 409 && result?.code === "DUPLICATE_REQUEST") {
                    setStatus("success");
                    return;
                }

                setError(typeof result?.error === "string" ? result.error : "No pudimos enviar tu solicitud. Inténtalo nuevamente.");
                setStatus("error");
                return;
            }

            setStatus("success");

        } catch {
            setStatus("error");
            setError("No pudimos conectar con el servidor. Inténtalo nuevamente.");

        } finally {
            submittingRef.current = false;
            resetTurnstile();
        }
    };

    const reset = () => {
        setSelected(initialService);
        setError("");
        setStatus("idle");
    };

    return { selected, setSelected, status, error, loading, handleSubmit, reset, turnstileToken,
        setTurnstileToken,
        turnstileResetKey };
}
