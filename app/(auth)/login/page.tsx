import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { LoginForm } from "@/app/components/auth/LoginForm";
import { getAdmin } from "@/app/lib/auth/requireAdmin";
import { Suspense } from "react";
import { AuthLoading } from "@/app/components/auth/AuthLoading";

export const metadata: Metadata = {
    title: "Iniciar sesión | Killa Digital",
    robots: { index: false, follow: false },
};

async function LoginContent() {
    const admin = await getAdmin();

    if (admin) redirect("/dashboard");

    return (
        <main className="grid min-h-dvh bg-[#F5F5FA] p-3 text-[#211B35] lg:grid-cols-[1fr_1fr]">
            <section className="relative isolate hidden flex-col justify-between overflow-hidden rounded-[28px] bg-[#5B21B6] p-10 text-white lg:flex xl:p-14">
                <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
                    <div className="absolute -right-32 -top-40 h-[500px] w-[500px] rotate-12 rounded-[40%] bg-violet-400/20" />
                    <div className="absolute -bottom-32 -left-20 h-[480px] w-[480px] -rotate-12 rounded-[38%] bg-violet-950/35" />
                    <div className="absolute bottom-[8%] right-[10%] h-[340px] w-[340px] rounded-full border border-white/15" />
                    <div className="absolute bottom-[5%] right-[7%] h-[400px] w-[400px] rounded-full border border-white/10" />
                </div>

                <Link href="/" className="w-fit">
                    <span className="block text-4xl font-bold tracking-[-0.065em]">
                        killa<span className="font-light">digital.</span>
                    </span>
                    <span className="mt-2 block text-[10px] font-medium uppercase tracking-[0.25em] text-violet-200">Workspace</span>
                </Link>

                <div className="relative my-12">
                    <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-[10px] font-semibold uppercase tracking-widest">
                        <span className="h-2 w-2 rounded-full bg-violet-200" />
                        Acceso privado
                    </span>

                    <h1 className="mt-6 text-[clamp(2.8rem,4.4vw,5rem)] font-bold leading-[1.04] tracking-[-0.05em]">
                        Tu negocio.<br />
                        <span className="text-[#DDD6FE]">Todo bajo control.</span>
                    </h1>

                    <p className="mt-5 max-w-md text-base leading-relaxed text-violet-100 xl:text-lg">
                        Gestiona tus clientes, oportunidades y proyectos desde un solo espacio de trabajo.
                    </p>

                    <div aria-hidden="true" className="mt-10 grid max-w-lg grid-cols-3 gap-3">
                        {["Solicitudes", "Clientes", "Proyectos"].map((label, index) => (
                            <div key={label} className="rounded-2xl border border-white/15 bg-white/10 p-4">
                                <span className="text-xs font-medium text-violet-200">0{index + 1}</span>
                                <p className="mt-4 text-sm font-semibold">{label}</p>
                                <div className="mt-3 h-1.5 w-full rounded-full bg-white/10">
                                    <div className="h-full rounded-full bg-violet-300" style={{ width: `${50 + index * 20}%` }} />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <footer className="flex items-center justify-between gap-4 text-xs text-violet-200">
                    <span>© 2026 Killa Digital</span>
                    <span>Lima, Perú</span>
                </footer>
            </section>

            <section className="flex min-w-0 flex-col items-center justify-center px-4 py-10 sm:px-10">
                <div className="w-full max-w-[430px]">
                    <Link href="/" className="mb-10 block w-fit lg:hidden">
                        <span className="text-3xl font-bold tracking-[-0.065em] text-violet-700">
                            killa<span className="font-light">digital.</span>
                        </span>
                        <span className="mt-1 block text-[10px] uppercase tracking-[0.2em] text-[#787187]">Workspace</span>
                    </Link>

                    <div className="mb-7 flex h-14 w-14 items-center justify-center rounded-2xl bg-violet-100 text-violet-700">
                        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className="h-7 w-7">
                            <rect x="4" y="10" width="16" height="11" rx="3" />
                            <path d="M8 10V7a4 4 0 0 1 8 0v3M12 14v3" />
                        </svg>
                    </div>

                    <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Bienvenido de nuevo.</h2>
                    <p className="mb-8 mt-3 text-sm leading-relaxed text-[#787187]">Ingresa tus credenciales para acceder a tu espacio de trabajo.</p>

                    <LoginForm />

                    <div className="mt-8 border-t border-[#E7E5ED] pt-6 text-center">
                        <Link href="/" className="text-sm font-medium text-[#787187] transition-colors hover:text-violet-700">
                            ← Volver a la web pública
                        </Link>
                    </div>
                </div>
            </section>
        </main>
    );
}

export default function LoginPage() {
    return (
        <Suspense fallback={<AuthLoading />}>
            <LoginContent />
        </Suspense>
    );
}