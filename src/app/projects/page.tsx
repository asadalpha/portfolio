"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { PORTFOLIO_DATA } from "@/lib/data";
import { FadeIn } from "@/components/ui/fade-in";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";

const CATEGORIES = ["All", "Mobile", "Web", "UI/UX", "AI"];

export default function ProjectsPage() {
    const [activeCategory, setActiveCategory] = useState("All");

    const filteredProjects = activeCategory === "All"
        ? PORTFOLIO_DATA.projects
        : PORTFOLIO_DATA.projects.filter((p: any) => p.category === activeCategory);

    return (
        <main className="min-h-screen pt-32 pb-24">
            <div className="max-w-3xl mx-auto px-6 space-y-12">
                {/* Back Button */}
                <FadeIn direction="down">
                    <Link
                        href="/"
                        className="inline-flex items-center gap-2 text-sm font-mono uppercase tracking-widest text-neutral-500 hover:text-neutral-900 dark:hover:text-neutral-100 transition-colors group"
                    >
                        <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
                        Back to Home
                    </Link>
                </FadeIn>

                {/* Header */}
                <FadeIn delay={0.1}>
                    <div className="space-y-4">
                        <h1 className="text-4xl font-serif font-semibold tracking-tight text-neutral-900 dark:text-white">
                            Selected Projects
                        </h1>
                        <p className="text-neutral-600 dark:text-neutral-400 leading-relaxed italic max-w-xl">
                            A comprehensive collection of my work in software development,
                            ranging from complex web systems to experimental AI models.
                        </p>
                    </div>
                </FadeIn>

                {/* Category Tags */}
                <FadeIn delay={0.2}>
                    <div className="flex flex-wrap gap-2">
                        {CATEGORIES.map((category) => (
                            <button
                                key={category}
                                onClick={() => setActiveCategory(category)}
                                className={cn(
                                    "px-4 py-2 text-xs font-mono uppercase tracking-widest rounded-full border transition-all duration-300",
                                    activeCategory === category
                                        ? "border-neutral-900 bg-neutral-900 text-white dark:border-white dark:bg-white dark:text-black"
                                        : "border-neutral-200 bg-transparent text-neutral-500 hover:border-neutral-400 dark:border-neutral-800 dark:text-neutral-400 dark:hover:border-neutral-600"
                                )}
                            >
                                {category}
                            </button>
                        ))}
                    </div>
                </FadeIn>

                {/* Filtered Project List */}
                <motion.div
                    layout
                    className="grid grid-cols-1 gap-12"
                >
                    <AnimatePresence mode="popLayout">
                        {filteredProjects.map((project: any) => (
                            <motion.div
                                key={project.title}
                                layout
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.95 }}
                                transition={{ duration: 0.3 }}
                                className="group"
                            >
                                <Link
                                    href={project.link}
                                    target="_blank"
                                    className="block space-y-4 relative"
                                >
                                    <ArrowUpRight
                                        className="absolute right-0 top-1 opacity-0 group-hover:opacity-100 transition-all duration-200 text-neutral-400"
                                        size={18}
                                    />

                                    <h3 className="text-xl font-semibold text-neutral-900 dark:text-neutral-100">
                                        {project.title}
                                    </h3>

                                    <p className="text-neutral-600 dark:text-neutral-400 text-sm leading-relaxed">
                                        {project.desc}
                                    </p>

                                    <div className="flex flex-wrap gap-2">
                                        {project.tags?.map((tag: string, index: number) => (
                                            <span
                                                key={index}
                                                className="text-[10px] font-mono uppercase tracking-widest px-2 py-1 rounded-md bg-neutral-100 dark:bg-neutral-800 text-neutral-500 dark:text-neutral-400 border border-neutral-200 dark:border-neutral-700/50"
                                            >
                                                {tag}
                                            </span>
                                        ))}
                                    </div>

                                    {/* Minimal Divider */}
                                    <div className="h-px w-full bg-neutral-200/60 dark:bg-neutral-800/60 mt-6" />
                                </Link>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </motion.div>

                {filteredProjects.length === 0 && (
                    <div className="py-20 text-center text-neutral-400 font-mono text-sm">
                        No projects found in this category.
                    </div>
                )}
            </div>
        </main>
    );
}

