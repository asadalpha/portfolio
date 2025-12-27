"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  MoveRight,
  Image as ImageIcon,
} from "lucide-react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { PORTFOLIO_DATA } from "@/lib/data";

export const Projects = () => {
  const featuredProjects = PORTFOLIO_DATA.projects.slice(0, 4);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const hideTimeout = useRef<NodeJS.Timeout | null>(null);

  /* Cursor smoothing */
  const springConfig = { stiffness: 70, damping: 18, mass: 0.6 };
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const x = useSpring(mouseX, springConfig);
  const y = useSpring(mouseY, springConfig);

  /* Global mouse tracking */
  useEffect(() => {
    const handleMove = (e: MouseEvent) => {
      mouseX.set(e.clientX - 160);
      mouseY.set(e.clientY - 95);
    };
    window.addEventListener("mousemove", handleMove);
    return () => window.removeEventListener("mousemove", handleMove);
  }, [mouseX, mouseY]);

  const handleHoverStart = (index: number) => {
    if (hideTimeout.current) clearTimeout(hideTimeout.current);
    setHoveredIndex(index);
  };

  const handleHoverEnd = () => {
    hideTimeout.current = setTimeout(() => {
      setHoveredIndex(null);
    }, 140);
  };

  return (
    <section
      id="projects"
      className="max-w-3xl mx-auto px-6 space-y-12 py-8 scroll-mt-28 relative"
    >
      {/* Preload images */}
      <div className="hidden">
        {featuredProjects.map(
          (p, i) => p.image && <img key={i} src={p.image} alt="" />
        )}
      </div>

      {/* 🎭 Floating image reveal */}
      <motion.div
        style={{ x, y }}
        className="fixed top-0 left-0 z-50 pointer-events-none
                   w-[320px] h-[190px] hidden md:block"
      >
        <motion.div
          className="w-full h-full rounded-xl overflow-hidden
                     bg-neutral-900/10 backdrop-blur-sm
                     border border-neutral-200/20 dark:border-neutral-800
                     shadow-2xl"
          animate={{
            clipPath:
              hoveredIndex !== null
                ? "inset(0% 0% 0% 0% round 16px)"
                : "inset(45% 45% 45% 45% round 48px)",
            opacity: hoveredIndex !== null ? 1 : 0,
          }}
          transition={{
            duration: 0.7,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          {hoveredIndex !== null && (
            <motion.img
              key={featuredProjects[hoveredIndex].image}
              src={featuredProjects[hoveredIndex].image}
              alt={featuredProjects[hoveredIndex].title}
              className="w-full h-full object-cover"
              initial={{ scale: 1.05, filter: "blur(10px)" }}
              animate={{ scale: 1, filter: "blur(0px)" }}
              transition={{ duration: 0.9, ease: "easeOut" }}
            />
          )}
        </motion.div>
      </motion.div>

      {/* Heading */}
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-mono uppercase tracking-wider text-neutral-500">
          Projects
        </h2>
     
      </div>

      {/* Project list */}
      <div className="flex flex-col space-y-10">
        {featuredProjects.map((project, i) => (
          <div key={i} className="group">
            <Link
              href={project.link}
              target="_blank"
              className="block space-y-4 relative z-10"
            >
              {/* Title row */}
              <div className="flex items-start justify-between">
                <h3 className="text-2xl font-semibold text-neutral-900 dark:text-neutral-50 tracking-tight">
                  {project.title}
                </h3>

                {/* 🖼️ icon + arrow */}
                <div className="flex items-center gap-3">
                  {project.image && (
                    <span
                      onMouseEnter={() => handleHoverStart(i)}
                      onMouseLeave={handleHoverEnd}
                      className="opacity-60 hover:opacity-100 transition-opacity cursor-pointer"
                    >
                      <ImageIcon
                        size={16}
                        className="text-neutral-500 hover:text-neutral-900
                                   dark:hover:text-neutral-100"
                      />
                    </span>
                  )}

                  <ArrowUpRight
                    size={18}
                    className="opacity-0 translate-x-2 -translate-y-2
                               group-hover:opacity-100
                               group-hover:translate-x-0
                               group-hover:translate-y-0
                               transition-all duration-200
                               text-neutral-400"
                  />
                </div>
              </div>

              <p className="text-base leading-relaxed text-neutral-700 dark:text-neutral-300 max-w-2xl">
                {project.desc}
              </p>

              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag, idx) => (
                  <span
                    key={idx}
                    className="text-xs font-medium px-2.5 py-1 rounded-md
                               bg-neutral-100 dark:bg-neutral-800
                               text-neutral-700 dark:text-neutral-300"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </Link>

            {i !== featuredProjects.length - 1 && (
              <div className="h-px bg-neutral-200/60 dark:bg-neutral-800/60 mt-8" />
            )}
          </div>
        ))}
      </div>
    </section>
  );
};
