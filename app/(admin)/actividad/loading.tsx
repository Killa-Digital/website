export default function Loading() {
    return (
        <div role="status" aria-label="Cargando historial de actividad" className="space-y-6 animate-pulse motion-reduce:animate-none">
            <div className="space-y-3">
                <div className="h-3 w-40 rounded bg-violet-100" />
                <div className="h-9 w-64 max-w-full rounded-xl bg-slate-200" />
                <div className="h-4 w-96 max-w-full rounded bg-slate-200" />
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                {Array.from({ length: 3 }, (_, index) => (
                    <div key={index} className="space-y-4 rounded-2xl border border-[#E7E5ED] bg-white p-5">
                        <div className="h-4 w-32 rounded bg-slate-200" />
                        <div className="h-9 w-20 rounded bg-slate-200" />
                        <div className="h-3 w-40 max-w-full rounded bg-slate-100" />
                    </div>
                ))}
            </div>

            <div className="divide-y divide-[#E7E5ED] overflow-hidden rounded-[22px] border border-[#E7E5ED] bg-white">
                <div className="grid grid-cols-1 gap-4 p-6 sm:grid-cols-3">
                    {Array.from({ length: 6 }, (_, index) => <div key={index} className="h-11 rounded-xl bg-slate-100" />)}
                </div>

                {Array.from({ length: 6 }, (_, index) => (
                    <div key={index} className="flex items-center gap-4 p-5">
                        <div className="h-11 w-11 shrink-0 rounded-xl bg-violet-100" />
                        <div className="flex-1 space-y-3">
                            <div className="h-4 w-48 max-w-full rounded bg-slate-200" />
                            <div className="h-3 w-32 rounded bg-slate-100" />
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}