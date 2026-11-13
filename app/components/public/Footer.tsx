import Link from "next/link";

const link =
    "transition-colors hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white";

export function Footer() {
    return (
        <footer className="fixed inset-x-0 bottom-0 z-50 border-t border-white/20 bg-slate-950/20 backdrop-blur-sm">
            <div className="px-6 md:px-12">
                <div className="container mx-auto flex h-16 items-center justify-between font-mono text-xs text-white/70">
                    <div className="flex items-center gap-6">
                        <span>© 2026 Killa Digital®</span>
                        <Link href="/servicios" className={`${link} hidden sm:inline`}>
                            Arquitectura de Software
                        </Link>
                    </div>
                    <Link href="/contacto" className={`${link} font-bold text-white`}>
                        Iniciar proyecto →
                    </Link>
                </div>
            </div>
        </footer>
    );
}