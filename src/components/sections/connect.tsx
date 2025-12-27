'use client';

import Link from "next/link";
import { Mail, Github, Linkedin, Code2, Copy, Check } from "lucide-react";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SpotifyCard } from "@/components/ui/spotify-card";
import { PORTFOLIO_DATA } from "@/lib/data";

export const ContactAndSocials = () => {
    const { email, socials } = PORTFOLIO_DATA.contact;
    const [copied, setCopied] = useState(false);

    const copyEmail = () => {
        navigator.clipboard.writeText(email);
        setCopied(true);
        setTimeout(() => setCopied(false), 10000);
    };

    const iconMap: { [key: string]: any } = {
        Github,
        Linkedin,
        Code2,
    };

    return (
        <section id="contact" className="max-w-3xl mx-auto px-6 py-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-8">
                <div className="space-y-6">
                    {/* Contact */}
                    <div className="flex items-center gap-3 text-neutral-400 text-sm">
                        <Mail size={16} className="opacity-80" />
                        <span className="font-mono">reach out →</span>

                        <button
                            onClick={copyEmail}
                            className="
                                text-neutral-300 
                                hover:text-neutral-100 
                                transition-colors 
                                font-mono
                            "
                        >
                            {email}
                        </button>

                        {/* Copy / Check */}
                        <button
                            onClick={copyEmail}
                            className="relative w-4 h-4"
                            aria-label="Copy email"
                        >
                            <AnimatePresence mode="wait">
                                {!copied ? (
                                    <motion.span
                                        key="copy"
                                        initial={{ opacity: 0, scale: 0.8 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        exit={{ opacity: 0, scale: 0.8 }}
                                        transition={{ duration: 0.15 }}
                                        className="absolute inset-0 text-neutral-500 hover:text-neutral-300 transition-colors"
                                    >
                                        <Copy size={14} />
                                    </motion.span>
                                ) : (
                                    <motion.span
                                        key="check"
                                        initial={{ opacity: 0, scale: 0.6 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        exit={{ opacity: 0, scale: 0.6 }}
                                        transition={{ duration: 0.15 }}
                                        className="absolute inset-0 text-emerald-400"
                                    >
                                        <Check size={14} />
                                    </motion.span>
                                )}
                            </AnimatePresence>
                        </button>
                    </div>

                    {/* Socials */}
                    <div className="flex items-center gap-8 text-sm">
                        {socials.map((social) => {
                            const Icon = iconMap[social.icon];
                            return (
                                <Link
                                    key={social.name}
                                    href={social.url}
                                    target="_blank"
                                    className="
                                        flex items-center gap-2 
                                        text-neutral-400 
                                        hover:text-neutral-100 
                                        transition-colors
                                    "
                                >
                                    <Icon size={16} />
                                    {social.name}
                                </Link>
                            );
                        })}
                    </div>
                </div>

                {/* Spotify */}
                <div className="w-full md:w-64">
                    <SpotifyCard />
                </div>
            </div>
        </section>
    );
};
