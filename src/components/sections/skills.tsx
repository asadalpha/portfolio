"use client";

import { motion } from "framer-motion";

export const Skills = () => {
    const categories = [
        {
            name: "Languages",
            items: [
                "Python",
                "JavaScript",
                "TypeScript",
                "Dart",
                "SQL",
                "HTML & CSS",
            ],
        },
        {
            name: "Frontend",
            items: [
                "React",
                "Next.js",
                "Flutter",
                "Tailwind CSS",
                "Framer Motion",
            ],
        },
        {
            name: "Backend & Database",
            items: [
                "Node.js",
                "Express.js",
                "FastAPI",
                "REST APIs",
                "MongoDB",
                "PostgreSQL",
                "Redis",
            ],
        },

        {
            name: "Cloud & Infrastructure",
            items: [
                "AWS",
                "Google Cloud",
                "Firebase",
                "Supabase",
                "Docker",
            ],
        },
        {
            name: "AI & LLM Tools",
            items: [
                "LangChain",
                "Hugging Face",
                "Prompt Engineering",
            ],
        },
    ];



    return (
        <section id="skills" className="max-w-3xl mx-auto px-6 space-y-12 py-8 scroll-mt-28">
            {/* Heading */}
            <div className="flex items-center gap-4">
                <h2 className="text-xl font-mono uppercase tracking-wider text-neutral-500">
                    Skills
                </h2>
            </div>

            {/* Skills Grid */}
            <div className="space-y-8">
                {categories.map((cat, i) => (
                    <motion.div
                        key={cat.name}
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.1, duration: 0.4 }}
                        className="space-y-4"
                    >
                        {/* Category Name */}
                        <h3 className="text-sm font-mono uppercase tracking-widest text-neutral-400">
                            {cat.name}
                        </h3>

                        {/* Skills List */}
                        <div className="flex flex-wrap gap-2">
                            {cat.items.map((item) => (
                                <span
                                    key={item}
                                    className="text-sm font-medium px-3 py-1.5 rounded-md
                                               bg-neutral-100 dark:bg-neutral-800
                                               text-neutral-700 dark:text-neutral-300
                                               hover:bg-neutral-200 dark:hover:bg-neutral-700
                                               transition-colors duration-200"
                                >
                                    {item}
                                </span>
                            ))}
                        </div>
                    </motion.div>
                ))}
            </div>
        </section>
    );
};