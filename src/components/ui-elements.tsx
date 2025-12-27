"use client";
import { ArrowUpRight } from "lucide-react";

// 1. Minimal Section Heading
export const SectionHeading = ({ children }: { children: React.ReactNode }) => (
  <h2 className="mb-6 text-xs font-mono font-bold uppercase tracking-widest text-muted-foreground">
    {children}
  </h2>
);

// 2. Project Card
export const ProjectCard = ({
  title,
  desc,
  tags,
  link,
  year,
}: {
  title: string;
  desc: string;
  tags: string[];
  link: string;
  year: string;
}) => {
  return (
    <a
      href={link}
      target="_blank"
      rel="noreferrer"
      className="group flex flex-col gap-3 rounded-xl border border-transparent p-4 -mx-4 transition-all hover:border-border hover:bg-secondary/30"
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
            <h3 className="font-semibold text-primary text-base">{title}</h3>
            <ArrowUpRight className="h-4 w-4 text-muted-foreground opacity-0 -translate-y-1 translate-x-1 transition-all group-hover:opacity-100 group-hover:translate-y-0 group-hover:translate-x-0" />
        </div>
        <span className="text-xs text-muted-foreground font-mono">{year}</span>
      </div>
      
      <p className="text-sm text-muted-foreground leading-relaxed">{desc}</p>
      
      <div className="flex flex-wrap gap-2 mt-2">
        {tags.map((tag) => (
          <span
            key={tag}
            className="inline-flex items-center rounded-md bg-secondary px-2 py-1 text-xs font-medium text-secondary-foreground ring-1 ring-inset ring-gray-500/10"
          >
            {tag}
          </span>
        ))}
      </div>
    </a>
  );
};