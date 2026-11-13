"use client";

import { useCallback, useEffect, useRef, useState } from "react";

const LOCK_MS = 700;
const WHEEL_THRESHOLD = 25;
const SWIPE_THRESHOLD = 50;

const isTypingTarget = (el: EventTarget | null) =>
    el instanceof HTMLElement &&
    (el.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(el.tagName));
export function useSlideNavigation(ids: readonly string[]) {
    const total = ids.length;
    const [current, setCurrent] = useState(0);
    const currentRef = useRef(0);
    const lockedRef = useRef(false);
    const timerRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

    const goTo = useCallback(
        (index: number) => {
            const target = Math.min(Math.max(index, 0), total - 1);
            if (lockedRef.current || target === currentRef.current) return;

            lockedRef.current = true;
            currentRef.current = target;
            setCurrent(target);

            clearTimeout(timerRef.current);
            timerRef.current = setTimeout(() => {
                lockedRef.current = false;
            }, LOCK_MS);
        },
        [total]
    );

    const next = useCallback(() => goTo(currentRef.current + 1), [goTo]);
    const prev = useCallback(() => goTo(currentRef.current - 1), [goTo]);

    useEffect(() => {
        const onWheel = (e: WheelEvent) => {
            const delta = Math.abs(e.deltaY) >= Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
            if (Math.abs(delta) < WHEEL_THRESHOLD) return;
            delta > 0 ? next() : prev();
        };

        const onKeyDown = (e: KeyboardEvent) => {
            if (e.altKey || e.ctrlKey || e.metaKey || isTypingTarget(e.target)) return;
            switch (e.key) {
                case "ArrowDown":
                case "ArrowRight":
                case "PageDown":
                    next();
                    break;
                case "ArrowUp":
                case "ArrowLeft":
                case "PageUp":
                    prev();
                    break;
                case "Home":
                    goTo(0);
                    break;
                case "End":
                    goTo(total - 1);
                    break;
            }
        };

        // Solo swipe horizontal: el scroll vertical nativo queda libre
        let startX = 0;
        let startY = 0;
        const onTouchStart = (e: TouchEvent) => {
            startX = e.touches[0].clientX;
            startY = e.touches[0].clientY;
        };
        const onTouchEnd = (e: TouchEvent) => {
            const dx = e.changedTouches[0].clientX - startX;
            const dy = e.changedTouches[0].clientY - startY;
            if (Math.abs(dx) < SWIPE_THRESHOLD || Math.abs(dx) < Math.abs(dy)) return;
            dx < 0 ? next() : prev();
        };

        window.addEventListener("wheel", onWheel, { passive: true });
        window.addEventListener("keydown", onKeyDown);
        window.addEventListener("touchstart", onTouchStart, { passive: true });
        window.addEventListener("touchend", onTouchEnd, { passive: true });
        return () => {
            window.removeEventListener("wheel", onWheel);
            window.removeEventListener("keydown", onKeyDown);
            window.removeEventListener("touchstart", onTouchStart);
            window.removeEventListener("touchend", onTouchEnd);
            clearTimeout(timerRef.current);
        };
    }, [next, prev, goTo, total]);

    useEffect(() => {
        const fromHash = () => {
            const idx = ids.indexOf(window.location.hash.slice(1));
            if (idx >= 0 && idx !== currentRef.current) {
                currentRef.current = idx;
                setCurrent(idx);
            }
        };
        fromHash();
        window.addEventListener("hashchange", fromHash);
        return () => window.removeEventListener("hashchange", fromHash);
    }, [ids]);

    useEffect(() => {
        history.replaceState(null, "", `#${ids[current]}`);
    }, [current, ids]);

    return { current, goTo, next, prev, isFirst: current === 0, isLast: current === total - 1, total };
}