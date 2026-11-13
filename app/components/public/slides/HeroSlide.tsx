import { SlideActions, SlideBadge, type SlideViewProps } from "./SlideParts";
import { HERO_CONTENT } from "./Slides.data";

export function HeroSlide({ slide }: SlideViewProps) {
    return (
        <div className="grid grid-cols-1 items-stretch border-y border-white/30 lg:grid-cols-12">
            <div className="flex flex-col justify-between py-10 lg:col-span-7 lg:border-r lg:border-white/30 lg:pr-12">
                <div>
                    <SlideBadge slide={slide} />
                    <h1 className="mt-6 text-4xl font-black uppercase leading-[0.98] tracking-tighter text-white sm:text-6xl xl:text-7xl">
                        {slide.title}
                    </h1>
                    <p className="mt-6 max-w-xl text-base leading-relaxed text-white sm:text-lg">
                        {slide.description}
                    </p>
                </div>
                <div className="mt-10 flex flex-wrap gap-4">
                    <SlideActions slide={slide} />
                </div>
            </div>

            <aside className="flex flex-col justify-between divide-y divide-white/30 bg-slate-950/30 lg:col-span-5">
                <div className="p-8">
                    <span className="font-mono text-xs font-bold uppercase tracking-widest text-white/80">
                        // PROPUESTA DE VALOR
                    </span>
                    <h3 className="mt-2 text-2xl font-bold text-white">{HERO_CONTENT.valueTitle}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-white/90">{HERO_CONTENT.valueText}</p>
                </div>

                <dl className="grid grid-cols-2 divide-x divide-white/30 font-mono">
                    {HERO_CONTENT.stats.map((s) => (
                        <div key={s.label} className="p-8">
                            <dt className="text-xs font-bold text-white/80">{s.label}</dt>
                            <dd className="mt-2 text-2xl font-black text-white sm:text-3xl">{s.value}</dd>
                            <dd className="mt-1 text-xs text-white/90">{s.note}</dd>
                        </div>
                    ))}
                </dl>
            </aside>
        </div>
    );
}