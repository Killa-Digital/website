import { SLIDES } from "./Slides.data";

const pad = (n: number) => String(n).padStart(2, "0");

export function SlideDots({ current, onSelect }: { current: number; onSelect: (i: number) => void }) {
    return (
        <nav aria-label="Secciones" className="fixed right-6 top-1/2 z-50 flex -translate-y-1/2 flex-col gap-3">
            {SLIDES.map((s, i) => (
                <button
                    key={s.id}
                    onClick={() => onSelect(i)}
                    aria-label={`Ir a ${s.shortTitle}`}
                    aria-current={current === i ? "step" : undefined}
                    title={s.shortTitle}
                    className={`cursor-pointer rounded-none transition-all duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
                        current === i ? "h-8 w-1.5 bg-white" : "h-3 w-1.5 bg-white/40 hover:bg-white/80"
                    }`}
                />
            ))}
        </nav>
    );
}

export function SlidePager({
                               current,
                               total,
                               onPrev,
                               onNext,
                           }: {
    current: number;
    total: number;
    onPrev: () => void;
    onNext: () => void;
}) {
    const btn =
        "cursor-pointer px-4 py-3 transition-colors hover:bg-white hover:text-slate-950 disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-white";

    return (
        <div className="fixed bottom-16 right-6 z-40 flex items-center border-x border-t border-white/30 bg-slate-950/80 font-mono text-xs text-white backdrop-blur-md md:right-12">
            <button onClick={onPrev} disabled={current === 0} className={`${btn} border-r border-white/20`}>
                ← ANT
            </button>
            <span className="px-4 py-3 font-bold tracking-widest">
                {pad(current + 1)} / {pad(total)}
            </span>
            <button onClick={onNext} disabled={current === total - 1} className={`${btn} border-l border-white/20`}>
                SIG →
            </button>
        </div>
    );
}