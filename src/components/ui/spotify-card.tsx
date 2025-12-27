"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

const PLAYLIST = [
    {
        title: "Starboy",
        artist: "The Weeknd, Daft Punk",
        albumArt: "bg-gradient-to-br from-red-500 to-pink-600",
        url: "https://open.spotify.com/track/7MXVkk9YMctZqd1Srtv4MB",
    },
    {
        title: "Nightcall",
        artist: "Kavinsky",
        albumArt: "bg-gradient-to-br from-purple-700 to-blue-900",
        url: "https://open.spotify.com/track/0U0ldCRmgCqhVvD6ksG63j",
    },
    {
        title: "Midnight City",
        artist: "M83",
        albumArt: "bg-gradient-to-br from-indigo-500 to-purple-500",
        url: "https://open.spotify.com/track/2QjOHCTQ1Jl3zawyYOpxh6",
    },
];

export function SpotifyCard({ className }: { className?: string }) {
    const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
    const [progress, setProgress] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setProgress((prev) => {
                if (prev >= 100) {
                    setCurrentTrackIndex((curr) => (curr + 1) % PLAYLIST.length);
                    return 0;
                }
                return prev + 0.5;
            });
        }, 100);

        return () => clearInterval(interval);
    }, []);

    const track = PLAYLIST[currentTrackIndex];

    return (
        <a
            href={track.url}
            target="_blank"
            rel="noopener noreferrer"
            className="block"
        >
            <div
                className={cn(
                    "flex items-center gap-4 p-3 rounded-2xl border border-neutral-200/60 dark:border-neutral-800",
                    "bg-white/50 dark:bg-neutral-900/50 backdrop-blur-md shadow-sm",
                    "hover:scale-[1.02] transition-transform duration-300 cursor-pointer",
                    className
                )}
            >
                {/* Album Art */}
                <div
                    className={cn(
                        "w-12 h-12 rounded-md flex-shrink-0 flex items-center justify-center relative overflow-hidden",
                        track.albumArt
                    )}
                >
                    <div className="absolute inset-0 flex items-end justify-center gap-[2px] pb-2">
                        {[1, 2, 3, 4].map((i) => (
                            <motion.div
                                key={i}
                                className="w-1 bg-white/80 rounded-t-sm"
                                animate={{
                                    height: [4, 12, 6, 14, 8],
                                }}
                                transition={{
                                    duration: 0.6,
                                    repeat: Infinity,
                                    repeatType: "reverse",
                                    delay: i * 0.1,
                                }}
                            />
                        ))}
                    </div>
                </div>

                {/* Info */}
                <div className="flex-1 min-w-0 flex flex-col justify-center gap-1">
                    <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-neutral-800 dark:text-neutral-100 truncate">
                            {track.title}
                        </span>
                        <SpotifyLogo className="w-4 h-4 text-[#1DB954]" />
                    </div>

                    <span className="text-[10px] text-neutral-500 dark:text-neutral-400 truncate">
                        {track.artist}
                    </span>

                    {/* Progress Bar */}
                    <div className="w-full h-1 bg-neutral-200 dark:bg-neutral-800 rounded-full mt-1 overflow-hidden">
                        <motion.div
                            className="h-full bg-[#1DB954]"
                            style={{ width: `${progress}%` }}
                            transition={{ ease: "linear" }}
                        />
                    </div>
                </div>
            </div>
        </a>
    );
}

function SpotifyLogo({ className }: { className?: string }) {
    return (
        <svg
            viewBox="0 0 24 24"
            fill="currentColor"
            className={className}
            xmlns="http://www.w3.org/2000/svg"
        >
            <path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z" />
        </svg>
    );
}
