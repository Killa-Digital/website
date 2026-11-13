import type { ReactNode } from "react";
import { Button } from "../../ui/Button";
import type { SlideMeta } from "./Slides.data";

export type SlideViewProps = { slide: SlideMeta };

export function SlideShell({
                               slide,
                               isActive,
                               children,
                           }: {
    slide: SlideMeta;
    isActive: boolean;
    children: ReactNode;
}) {
    return (
        <section
            id={slide.id}
            aria-roledescription="diapositiva"
            aria-label={`${slide.number} ${slide.shortTitle}`}
            inert={!isActive}
            className="flex h-dvh w-screen shrink-0 overflow-y-auto px-6 pt-20 pb-16 md:px-12"
        >
            <div className="container mx-auto my-auto">{children}</div>
        </section>
    );
}

export function SlideBadge({ slide }: SlideViewProps) {
    return (
        <div className="inline-flex items-center gap-3">
            <span
                className={`bg-white px-2.5 py-1 font-mono text-xs font-extrabold tracking-widest ${slide.badgeText}`}
            >
                {slide.number}
            </span>
            <span className="font-mono text-xs font-bold tracking-widest uppercase text-white">
                {slide.tag}
            </span>
        </div>
    );
}

export function SlideActions({
                                 slide,
                                 fullWidth = false,
                             }: SlideViewProps & { fullWidth?: boolean }) {
    const cls = fullWidth ? "w-full" : undefined;
    return (
        <>
            <Button href={slide.ctaPrimary.href} variant="solid-white" className={cls}>
                {slide.ctaPrimary.text}
            </Button>
            <Button href={slide.ctaSecondary.href} variant="outline-white" className={cls}>
                {slide.ctaSecondary.text}
            </Button>
        </>
    );
}