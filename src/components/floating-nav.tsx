"use client";

import { useTheme } from "next-themes";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Icons } from "@/components/ui/icons";
import { cn } from "@/lib/utils";

export function TopNav() {
  const { theme, setTheme } = useTheme();
  const pathname = usePathname();
  const [activeHash, setActiveHash] = useState("");

  // Track hash changes
  useEffect(() => {
    const handleHashChange = () => {
      setActiveHash(window.location.hash);
    };

    // Set initial hash
    handleHashChange();

    window.addEventListener("hashchange", handleHashChange);
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  const NavLinks = [
    { href: "/", label: "Home", icon: Icons.Home },
    { href: "/#work", label: "Work", icon: Icons.Briefcase },
    { href: "/#projects", label: "Projects", icon: Icons.Folder },
  ];

  const isActive = (href: string) => {
    // Exact match for home
    if (href === "/" && pathname === "/" && !activeHash) {
      return true;
    }

    // Hash-based links
    if (href.startsWith("/#")) {
      const hash = href.replace("/", "");
      return pathname === "/" && activeHash === hash;
    }

    return pathname === href;
  };

  return (
    <div className="fixed top-6 left-1/2 -translate-x-1/2 z-50">
      <nav
        className={cn(
          "flex items-center gap-2 px-5 py-2 rounded-full backdrop-blur-2xl",
          "bg-white/50 dark:bg-black/40 border border-white/20 dark:border-white/10",
          "shadow-[0_4px_25px_rgba(0,0,0,0.15)]",
          "animate-navFadeIn"
        )}
      >
        {/* Logo */}
        <Link
          href="/"
          className="hidden md:block text-lg font-semibold pl-3 pr-2 tracking-tight"
        >
          AJ<span className="text-neutral-400">.</span>
        </Link>

        {/* Links */}
        <div className="flex items-center gap-1">
          {NavLinks.map((l) => {
            const active = isActive(l.href);

            return (
              <Link
                key={l.href}
                href={l.href}
                scroll={!l.href.startsWith("/#")}
                className={cn(
                  "px-4 py-2 rounded-full text-sm font-medium transition-all duration-200",
                  "hover:scale-[1.03] hover:bg-white/40 dark:hover:bg-neutral-800/40",
                  active
                    ? "bg-white/90 dark:bg-neutral-900/80 shadow text-black dark:text-white"
                    : "text-neutral-600 dark:text-neutral-300"
                )}
              >
                <span className="hidden md:block">{l.label}</span>
                <span className="md:hidden">
                  <l.icon className="w-5 h-5" />
                </span>
              </Link>
            );
          })}
        </div>

        {/* Divider */}
        <div className="w-px h-6 bg-neutral-400/30 dark:bg-neutral-600/40 mx-1" />

        {/* Theme Toggle */}
        <button
          onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
          className="relative p-3 rounded-full hover:bg-white/40 dark:hover:bg-neutral-700/40 transition-all duration-300 flex items-center justify-center"
          aria-label="Toggle theme"
        >
          <Icons.Sun className="w-5 h-5 rotate-0 scale-100 dark:-rotate-90 dark:scale-0 transition-all absolute" />
          <Icons.Moon className="w-5 h-5 rotate-90 scale-0 dark:rotate-0 dark:scale-100 transition-all absolute" />
        </button>
      </nav>
    </div>
  );
}