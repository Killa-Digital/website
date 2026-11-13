"use client";

import { HeroSlide } from "./slides/HeroSlide";
import { SystemsSlide } from "./slides/SystemsSlide";
import { StackSlide } from "./slides/StackSlide";
import { LaunchSlide } from "./slides/LaunchSlide";
import {SLIDE_IDS, SlideMeta, SLIDES} from "@/app/components/public/slides/Slides.data";
import {SlideShell, SlideViewProps} from "@/app/components/public/slides/SlideParts";
import {ComponentType} from "react";
import {useSlideNavigation} from "@/app/components/public/slides/useSlideNavigation";
import {SlideDots, SlidePager} from "@/app/components/public/slides/SlideControls";

const VIEWS: Record<SlideMeta["id"], ComponentType<SlideViewProps>> = {
    hero: HeroSlide,
    sistemas: SystemsSlide,
    stack: StackSlide,
    cta: LaunchSlide,
};

export function LandingShowcase() {
    const { current, goTo, next, prev, total } = useSlideNavigation(SLIDE_IDS);
    const active = SLIDES[current];

    return (
        <div
            className={`relative h-dvh w-screen overflow-hidden text-white transition-colors duration-700 ease-in-out motion-reduce:transition-none ${active.bgClass}`}
        >
            <div aria-hidden className="pointer-events-none fixed inset-0 z-0">
                <div className="container mx-auto h-full border-x border-white/15" />
                <div className="absolute left-0 top-20 w-full border-b border-white/20" />
                <div className="absolute bottom-16 left-0 w-full border-t border-white/20" />
            </div>

            {/* Pista horizontal */}
            <div
                className="relative z-10 flex h-full w-full transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform motion-reduce:transition-none"
                style={{ transform: `translate3d(${-current * 100}vw, 0, 0)` }}
            >
                {SLIDES.map((slide, i) => {
                    const View = VIEWS[slide.id];
                    return (
                        <SlideShell key={slide.id} slide={slide} isActive={i === current}>
                            <View slide={slide} />
                        </SlideShell>
                    );
                })}
            </div>

            <SlideDots current={current} onSelect={goTo} />
            <SlidePager current={current} total={total} onPrev={prev} onNext={next} />

            <p className="sr-only" aria-live="polite">
                Sección {current + 1} de {total}: {active.shortTitle}
            </p>
        </div>
    );
}