
export function AuthLoading() {
    return (
        <div role="status" className="flex min-h-dvh items-center justify-center bg-[#F5F5FA]">
            <div className="flex flex-col items-center gap-4">
                <span className="text-3xl font-bold tracking-[-0.065em] text-violet-700">
                    killa<span className="font-light">digital.</span>
                </span>
                <span className="h-7 w-7 animate-spin rounded-full border-2 border-violet-200 border-t-violet-600 motion-reduce:animate-none" />
                <p className="text-xs font-medium text-[#787187]">Verificando sesión...</p>
            </div>
        </div>
    );
}