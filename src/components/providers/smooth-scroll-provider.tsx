"use client";

import { ReactNode, useEffect, useRef } from "react";
import Lenis from "lenis";

export const SmoothScrollProvider = ({ children }: { children: ReactNode }) => {
    const scrollRef = useRef<Lenis | null>(null);

    useEffect(() => {
        // Initialize Lenis
        const lenis = new Lenis({
            duration: 1.2,
            easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // easeOutExpo
            orientation: "vertical",
            gestureOrientation: "vertical",
            smoothWheel: true,
            wheelMultiplier: 1,
            touchMultiplier: 2,
        });

        scrollRef.current = lenis;

        // RAF Loop
        function raf(time: number) {
            if (scrollRef.current) {
                scrollRef.current.raf(time);
            }
            requestAnimationFrame(raf);
        }

        requestAnimationFrame(raf);

        return () => {
            // Cleanup
            if (scrollRef.current) {
                scrollRef.current.destroy();
                scrollRef.current = null;
            }
        };
    }, []);

    return (
        <>
            {/* Scroll Wrapper */}
            {children}
        </>
    );
};
