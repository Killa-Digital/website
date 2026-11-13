import { Button } from "../../ui/Button";
import { SlideBadge, type SlideViewProps } from "./SlideParts";
import { SYSTEM_MODULES } from "./Slides.data";

export function SystemsSlide({ slide }: SlideViewProps) {
    return (
        <>
            <div className="mb-10 grid grid-cols-1 items-end gap-6 lg:grid-cols-12">
                <div className="lg:col-span-7">
                    <SlideBadge slide={slide} />
                    <h2 className="mt-4 text-4xl font-black uppercase leading-none tracking-tighter text-white sm:text-6xl">
                        {slide.title}
                    </h2>
                </div>
                <p className="border-l-2 border-white pl-5 text-base leading-relaxed text-white sm:text-lg lg:col-span-5">
                    {slide.description}
                </p>
            </div>

            <div className="grid grid-cols-1 divide-y divide-white/35 border border-white/35 md:grid-cols-3 md:divide-x md:divide-y-0">
                {SYSTEM_MODULES.map((m, i) => (
                    <article
                        key={m.title}
                        className="flex min-h-[230px] flex-col justify-between bg-slate-950/35 p-8"
                    >
                        <div className="flex items-center justify-between font-mono text-xs font-bold text-white">
                            <span className="bg-white/20 px-2.5 py-1">
                                MÓDULO // {String(i + 1).padStart(2, "0")}
                            </span>
                            <span>ACTIVO</span>
                        </div>
                        <div className="mt-6">
                            <h3 className="text-2xl font-extrabold uppercase tracking-tight text-white">
                                {m.title}
                            </h3>
                            <p className="mt-2 text-sm leading-relaxed text-white/95">{m.text}</p>
                        </div>
                    </article>
                ))}

                <article className="flex min-h-[230px] flex-col justify-between bg-white p-8 text-slate-950">
                    <div className="flex items-center justify-between font-mono text-xs font-bold text-slate-600">
                        <span>SIGUIENTE PASO</span>
                        <span aria-hidden>→</span>
                    </div>
                    <div className="mt-4">
                        <h3 className="text-2xl font-black uppercase tracking-tight">Automatiza hoy</h3>
                        <p className="mb-6 mt-2 text-sm text-slate-700">
                            Diseñamos el sistema exacto para las reglas de tu negocio.
                        </p>
                        <Button href={slide.ctaPrimary.href} variant="solid-dark" className="w-full">
                            {slide.ctaPrimary.text}
                        </Button>
                    </div>
                </article>
            </div>
        </>
    );
}