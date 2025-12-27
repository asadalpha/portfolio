import { PORTFOLIO_DATA } from "@/lib/data";
import React from "react";

export const Experience = () => {
  return (
    <section id="work" className="max-w-3xl mx-auto px-6 space-y-12 py-8 scroll-mt-28">
      {/* Heading */}
      <div className="flex items-center gap-4">
        <h2 className="text-xl font-mono uppercase tracking-wider text-neutral-500">
          Experience
        </h2>
      </div>

      {/* Experience List */}
      <div className="flex flex-col space-y-10">
        {PORTFOLIO_DATA.experience.map((job, i) => (
          <div key={i} className="group">
            <div className="block space-y-3 relative">

              {/* Title */}
              <h3 className="text-lg font-semibold text-neutral-900 dark:text-neutral-50">
                {job.role}{" "}
                <span className="text-neutral-500 dark:text-neutral-400">at</span> {job.company}
              </h3>

              {/* Time */}
              <p className="text-xs text-neutral-400 font-mono">
                {job.time}
              </p>

              {/* Description */}
              <p className="text-base leading-relaxed text-neutral-700 dark:text-neutral-300">
                {job.desc}
              </p>
            </div>

            {/* Minimal Divider */}
            {i !== PORTFOLIO_DATA.experience.length - 1 && (
              <div className="h-px w-full bg-neutral-200/60 dark:bg-neutral-800/60 mt-6"></div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
};
