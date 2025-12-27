"use client";

import React, { useEffect, useState } from "react";
import { ArrowUpRight, MoveRight } from "lucide-react";

export const Hero = () => {
    const [time, setTime] = useState("");

    useEffect(() => {
        const updateTime = () => {
            const now = new Date();
            const ist = new Intl.DateTimeFormat("en-IN", {
                hour: "2-digit",
                minute: "2-digit",
                hour12: false,
            }).format(now);
            setTime(ist);
        };

        updateTime();
        const interval = setInterval(updateTime, 1000);
        return () => clearInterval(interval);
    }, []);

    return (
        <main className="w-full pt-32 pb-10">
            {/* TEXT SECTION */}
            <div className="max-w-3xl mx-auto px-6 min-h-[40vh] space-y-6">
                <h1 className="text-5xl md:text-6xl font-serif font-semibold tracking-tight text-neutral-900 dark:text-white leading-tight">
                    Asad Jawed
                </h1>

                <p className="text-xl leading-relaxed text-neutral-700 dark:text-neutral-300 max-w-2xl">
                    Software Developer with an interest in building clean, minimal and
                    performance-focused digital products. Passionate about crafting
                    intuitive user experiences and scalable systems.
                </p>

                {/* ===== ADDRESS / META LINE (ALIGNED) ===== */}
                <div className="flex items-center gap-4 text-sm text-neutral-500 dark:text-neutral-400">
                    {/* Location */}
                    <span className="tracking-wide whitespace-nowrap">India</span>

                    {/* Divider */}
                    <div className="flex-1 border-t border-neutral-700/40" />

                    {/* Time */}
                    <span className="tracking-wide whitespace-nowrap">
                        IST — {time}
                    </span>

                    {/* Divider */}
                    <div className="flex-1 border-t border-neutral-700/40" />

                    {/* Open to work */}
                    <span className="tracking-wide text-emerald-400 flex items-center gap-1">
                        <span className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse"></span>
                        <span className="animate-pulse">OPEN TO WORK</span>
                    </span>
                </div>

                {/* RESUME BUTTON */}
                <div className="pt-2">
                    <a
                        href="/resume.pdf"
                        target="_blank"
                        className="inline-flex items-center gap-2 px-6 py-3 rounded border border-neutral-200 dark:border-neutral-800 text-sm font-mono uppercase tracking-widest text-neutral-500 hover:bg-neutral-100 dark:hover:bg-neutral-900 transition-all group"
                    >
                        Resume
                        <MoveRight size={16} className="group-hover:translate-x-1 transition-transform" />
                    </a>
                </div>
            </div>
        </main>
    );
};