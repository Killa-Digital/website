import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { requireAdmin } from "@/app/lib/auth/requireAdmin";
import { ActividadManager } from "@/app/components/admin/actividad/ActividadManager";
import { getActividad, getActividadAdministradores, parseActividadFilters } from "@/app/lib/repositories/actividad.repository";

export const metadata: Metadata = {
    title: "Actividad | Killa Digital",
    robots: { index: false, follow: false },
};

interface Props {
    searchParams: Promise<Record<string, string | string[] | undefined>>;
}

export default async function ActividadPage({ searchParams }: Props) {
    await requireAdmin();

    const filters = parseActividadFilters(await searchParams);

    const [result, administradores] = await Promise.all([
        getActividad(filters),
        getActividadAdministradores(),
    ]);

    if (filters.page > result.totalPages) {
        const params = new URLSearchParams();

        for (const [key, value] of Object.entries(filters)) {
            if (key !== "page" && value) params.set(key, String(value));
        }

        if (result.totalPages > 1) params.set("page", String(result.totalPages));

        redirect(`/actividad${params.size ? `?${params.toString()}` : ""}`);
    }

    return <ActividadManager result={result} filters={filters} administradores={administradores} />;
}