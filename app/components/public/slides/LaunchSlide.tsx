import { SlideActions, SlideBadge, type SlideViewProps } from "./SlideParts";
import { LAUNCH_PHASES } from "./Slides.data";

export function LaunchSlide({ slide }: SlideViewProps) {
    return (
        <div className="border-y border-white/35 py-10">
            <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
                <div className="lg:col-span-8">
                    <SlideBadge slide={slide} />
                    <h2 className="mt-6 text-4xl font-black uppercase leading-[0.95] tracking-tighter text-white sm:text-6xl xl:text-7xl">
                        {slide.title}
                    </h2>
                    <p className="mt-6 max-w-2xl text-base leading-relaxed text-white sm:text-lg">
                        {slide.description}
                    </p>
                </div>
                <div className="flex flex-col gap-4 sm:flex-row lg:col-span-4 lg:flex-col">
                    <SlideActions slide={slide} fullWidth />
                </div>
            </div>

            <ol className="mt-12 grid grid-cols-1 divide-y divide-white/35 border border-white/35 bg-slate-950/35 md:grid-cols-3 md:divide-x md:divide-y-0">
                {LAUNCH_PHASES.map((p, i) => (
                    <li key={p.title} className="p-6">
                        <span className="bg-white px-2 py-0.5 font-mono text-xs font-bold text-slate-950">
                            FASE {String(i + 1).padStart(2, "0")}
                        </span>
                        <strong className="mt-3 block text-lg font-bold uppercase text-white">
                            {p.title}
                        </strong>
                        <p className="mt-1 text-sm text-white/90">{p.text}</p>
                    </li>
                ))}
            </ol>
        </div>
    );
}