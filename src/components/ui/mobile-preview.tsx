"use client";

import React from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { cn } from "@/lib/utils";

export function MobilePreview({
  className,
  image,
}: {
  className?: string;
  image: string; // the screenshot inside phone
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{ scale: 1.02 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className={cn(
        "relative w-[250px] h-[520px] rounded-[2rem] p-[12px]",
        "bg-white/10 dark:bg-black/20 backdrop-blur-xl",
        "border border-white/20 dark:border-neutral-700",
        "shadow-[0_0_50px_-15px_rgba(0,0,0,0.4)]",
        "overflow-hidden flex items-center justify-center",
        className
      )}
    >
      {/* Inner Screen */}
      <div
        className="w-full h-full overflow-y-scroll rounded-[1.6rem] hide-scrollbar"
        style={{
          maskImage:
            "linear-gradient(to bottom, black 88%, transparent 100%)",
        }}
      >
        <Image
          src={image}
          alt="Mobile UI Preview"
          width={400}
          height={800}
          className="w-full h-auto pointer-events-none rounded-[1.6rem] pt-16 rounded-[1.6rem]"
        />
      </div>

      {/* Top Notch */}
      <div className="absolute top-4 left-1/2 -translate-x-1/2 w-24 h-5 rounded-full bg-black/30 dark:bg-white/10 backdrop-blur-md"></div>

      {/* Side Buttons */}
      <div className="absolute left-0 top-28 w-1 h-8 rounded-r-xl bg-neutral-300/40 dark:bg-neutral-600/40"></div>
      <div className="absolute left-0 top-40 w-1 h-6 rounded-r-xl bg-neutral-300/40 dark:bg-neutral-600/40"></div>
      <div className="absolute left-0 top-52 w-1 h-6 rounded-r-xl bg-neutral-300/40 dark:bg-neutral-600/40"></div>

      {/* Glow */}
      <div className="absolute inset-0 rounded-[2rem] bg-gradient-to-br from-white/10 to-transparent pointer-events-none"></div>
    </motion.div>
  );
}
