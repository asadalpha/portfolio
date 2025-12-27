"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import { motion, useSpring, useMotionValue, useTransform } from "framer-motion";

export const Fun = () => {
    const ref = useRef<HTMLDivElement>(null);
    const [isHovering, setIsHovering] = useState(false);

    // Mouse Physics
    const x = useMotionValue(0);
    const y = useMotionValue(0);

    const mouseXSpring = useSpring(x, { stiffness: 120, damping: 20 });
    const mouseYSpring = useSpring(y, { stiffness: 120, damping: 20 });

    const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["15deg", "-15deg"]);
    const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-15deg", "15deg"]);

    // Magnetic Move
    const moveX = useTransform(mouseXSpring, [-0.5, 0.5], ["-20px", "20px"]);
    const moveY = useTransform(mouseYSpring, [-0.5, 0.5], ["-20px", "20px"]);

    // Glare
    const glareX = useTransform(mouseXSpring, [-0.5, 0.5], ["0%", "100%"]);
    const glareY = useTransform(mouseYSpring, [-0.5, 0.5], ["0%", "100%"]);

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        if (!ref.current) return;

        const rect = ref.current.getBoundingClientRect();
        const mouseX = e.clientX - rect.left;
        const mouseY = e.clientY - rect.top;

        x.set(mouseX / rect.width - 0.5);
        y.set(mouseY / rect.height - 0.5);
    };

    const handleMouseLeave = () => {
        setIsHovering(false);
        x.set(0);
        y.set(0);
    };

    return (
        <section
            id="playground"
            className="max-w-3xl mx-auto px-6 py-24 scroll-mt-28"
        >
            {/* Header */}
            <div className="flex items-center justify-between mb-16">
                <h2 className="text-xl font-mono uppercase tracking-wider text-neutral-500">
                    Interactive Card
                </h2>
                <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-neutral-400">
                    <span className="w-2 h-2 rounded-full bg-orange-400 animate-pulse" />
                    Interactive
                </div>
            </div>

            {/* Centered Card */}
            <div className="flex items-center justify-center">
                <motion.div
                    ref={ref}
                    onMouseMove={handleMouseMove}
                    onMouseEnter={() => setIsHovering(true)}
                    onMouseLeave={handleMouseLeave}
                    style={{
                        rotateX,
                        rotateY,
                        x: moveX,
                        y: moveY,
                        transformStyle: "preserve-3d",
                    }}
                    className="
                        relative
                        h-[300px] sm:h-[400px]
                        w-full max-w-[520px]
                        rounded-2xl
                        bg-neutral-100 dark:bg-neutral-900
                        border border-neutral-200 dark:border-neutral-800
                        flex items-center justify-center
                        cursor-none
                        perspective-1000
                        group
                    "
                >
                    {/* Hover Badge */}
                    <motion.div
                        style={{ translateZ: 50 }}
                        className="
                            absolute top-4 right-4
                            px-3 py-1
                            bg-white/90 dark:bg-black/90
                            backdrop-blur
                            rounded-full
                            text-[10px]
                            font-mono
                            uppercase tracking-widest
                            border border-neutral-200 dark:border-neutral-800
                            shadow-sm
                            transition-opacity duration-300
                            group-hover:opacity-0
                        "
                    >
                        Hover Me
                    </motion.div>

                    {/* Image */}
                    <div className="
                        relative
                        w-[50%] h-[80%]
                        rounded-xl overflow-hidden
                        shadow-2xl
                        border border-neutral-200 dark:border-neutral-800
                        transition-all duration-500
                        group-hover:shadow-emerald-500/20
                    ">
                        <Image
                            src="/screenshot.jpeg"
                            alt="Interactive Preview"
                            fill
                            className="object-cover transition-transform duration-500 group-hover:scale-105"
                            
                        />

                        {/* Glare */}
                        <motion.div
                            style={{
                                left: glareX,
                                top: glareY,
                                x: "-50%",
                                y: "-50%",
                                background:
                                    "radial-gradient(circle, rgba(255,255,255,0.4) 0%, transparent 60%)",
                            }}
                            className="
                                absolute
                                w-[200%] h-[200%]
                                opacity-0
                                group-hover:opacity-100
                                pointer-events-none
                                mix-blend-overlay
                                transition-opacity duration-300
                            "
                        />
                    </div>

                    {/* Floating Text */}
                    <motion.div
                        style={{ translateZ: 80 }}
                        className="
                            absolute bottom-12 left-12 right-12
                            text-white
                            opacity-0
                            group-hover:opacity-100
                            transition-opacity duration-300
                            pointer-events-none
                            mix-blend-difference
                        "
                    >
                        
                      
                    </motion.div>

                    {/* Cursor Follower */}
                    <motion.div
                        className="
                            absolute
                            w-20 h-20
                            rounded-full
                            border border-white/50
                            bg-white/5
                            backdrop-blur-[2px]
                            pointer-events-none
                            flex items-center justify-center
                            opacity-0
                            group-hover:opacity-100
                            transition-opacity duration-200
                        "
                        style={{
                            left: "50%",
                            top: "50%",
                            x: useTransform(
                                mouseXSpring,
                                [-0.5, 0.5],
                                ["-250%", "250%"]
                            ),
                            y: useTransform(
                                mouseYSpring,
                                [-0.5, 0.5],
                                ["-200%", "200%"]
                            ),
                        }}
                    >
                        <span className="text-[10px] font-mono uppercase tracking-widest text-white">
                            View
                        </span>
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
};
