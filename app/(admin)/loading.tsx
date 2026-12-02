export default function Loading() {
    return (
        <div role="status" aria-label="Cargando contenido" className="animate-pulse space-y-6 motion-reduce:animate-none">
            <div className="space-y-3">
                <div className="h-3 w-32 rounded-full bg-violet-100" />
                <div className="h-9 w-64 max-w-full rounded-xl bg-[#E7E5ED]" />
                <div className="h-4 w-96 max-w-full rounded-full bg-[#E7E5ED]" />
            </div>

            <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
                {Array.from({ length: 4 }, (_, i) => (
                    <div key={i} className="space-y-4 rounded-[20px] border border-[#E7E5ED] bg-white p-5">
                        <div className="h-10 w-10 rounded-xl bg-violet-100" />
                        <div className="h-3 w-24 rounded-full bg-[#E7E5ED]" />
                        <div className="h-8 w-20 rounded-lg bg-[#E7E5ED]" />
                        <div className="h-3 w-full rounded-full bg-[#F5F5FA]" />
                    </div>
                ))}
            </div>

            <div className="space-y-5 rounded-[20px] border border-[#E7E5ED] bg-white p-6">
                <div className="h-5 w-40 rounded-full bg-[#E7E5ED]" />
                {Array.from({ length: 5 }, (_, i) => (
                    <div key={i} className="flex items-center gap-4 border-b border-[#F5F5FA] pb-4">
                        <div className="h-10 w-10 shrink-0 rounded-xl bg-violet-50" />
                        <div className="flex-1 space-y-2">
                            <div className="h-4 w-2/5 rounded-full bg-[#E7E5ED]" />
                            <div className="h-3 w-3/5 rounded-full bg-[#F5F5FA]" />
                        </div>
                        <div className="h-7 w-20 rounded-full bg-[#F5F5FA]" />
                    </div>
                ))}
            </div>
        </div>
    );
}