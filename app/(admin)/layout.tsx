import Link from "next/link";

export default function AdminLayout({
                                        children,
                                    }: {
    children: React.ReactNode;
}) {
    return (
        <div className="flex min-h-screen bg-slate-50">
            <aside className="hidden w-64 flex-col border-r bg-white p-4 md:flex">
                <div className="mb-8 px-2 font-bold text-lg text-slate-900">
                    Panel Killa
                </div>
                <nav className="flex flex-col gap-2">
                    <Link href="/dashboard" className="rounded-md px-3 py-2 text-sm font-medium text-slate-600 hover:bg-slate-100 hover:text-slate-900">Dashboard</Link>
                    <Link href="/pedidos" className="rounded-md px-3 py-2 text-sm font-medium text-slate-600 hover:bg-slate-100 hover:text-slate-900">Pedidos</Link>
                    <Link href="/clientes" className="rounded-md px-3 py-2 text-sm font-medium text-slate-600 hover:bg-slate-100 hover:text-slate-900">Clientes</Link>
                </nav>
            </aside>

            <div className="flex flex-1 flex-col">
                <header className="flex h-16 items-center justify-between border-b bg-white px-6">
                    <div className="md:hidden font-bold text-blue-600">Panel Killa</div>
                    <div className="ml-auto flex items-center gap-3 text-sm">
                        <span className="font-medium text-slate-700">Administrador</span>
                        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-600 text-white font-bold">
                            A
                        </div>
                    </div>
                </header>

                <main className="flex-1 p-6">
                    {children}
                </main>
            </div>
        </div>
    );
}