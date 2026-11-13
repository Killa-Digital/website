import { SlideActions, SlideBadge, type SlideViewProps } from "./SlideParts";
import { STACK_LAYERS } from "./Slides.data";

export function StackSlide({ slide }: SlideViewProps) {
    return (
        <div className="grid grid-cols-1 border-y border-white/35 lg:grid-cols-12">
            <div className="flex flex-col justify-between border-b border-white/35 py-10 lg:col-span-5 lg:border-b-0 lg:border-r lg:pr-12">
                <div>
                    <SlideBadge slide={slide} />
                    <h2 className="mt-6 text-4xl font-black uppercase leading-[0.98] tracking-tighter text-white sm:text-5xl">
                        {slide.title}
                    </h2>
                    <p className="mt-6 text-base leading-relaxed text-white sm:text-lg">
                        {slide.description}
                    </p>
                </div>
                <div className="mt-10 flex flex-wrap gap-4">
                    <SlideActions slide={slide} />
                </div>
            </div>

            <ul className="flex flex-col justify-center divide-y divide-white/30 bg-slate-950/35 lg:col-span-7">
                {STACK_LAYERS.map((item) => (
                    <li
                        key={item.layer}
                        className="flex flex-col justify-between gap-3 p-6 transition-colors hover:bg-white/10 sm:flex-row sm:items-center md:px-10"
                    >
                        <div className="flex items-center gap-4">
                            <span className="bg-white/20 px-2.5 py-1 font-mono text-xs font-bold text-white">
                                {item.layer}
                            </span>
                            <strong className="text-xl font-bold tracking-tight text-white">
                                {item.tech}
                            </strong>
                        </div>
                        <span className="self-start bg-white px-3 py-1 font-mono text-xs font-bold text-slate-950 sm:self-auto">
                            {item.spec}
                        </span>
                    </li>
                ))}
            </ul>
        </div>
    );
}