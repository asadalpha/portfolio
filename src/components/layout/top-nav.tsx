"use client";

import { useState, useEffect } from "react";
import { useTheme } from "next-themes";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Icons } from "@/components/ui/icons";
import { cn } from "@/lib/utils";

export function TopNav() {
  const { theme, setTheme } = useTheme();
  const pathname = usePathname();
  const [hash, setHash] = useState("");

  useEffect(() => {
    const handleHashChange = () => {
      setHash(window.location.hash);
    };

    // Initial set
    setHash(window.location.hash);

    window.addEventListener("hashchange", handleHashChange);
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  // Update hash when pathname changes (e.g. navigating between pages)
  useEffect(() => {
    setHash(window.location.hash);
  }, [pathname]);

  const NavLinks = [
    { href: "/#work", label: "Work", icon: Icons.Briefcase },
    { href: "/projects", label: "Projects", icon: Icons.Folder },
    { href: "/#contact", label: "Contact", icon: Icons.Mail },
    { href: "/playground", label: "Playground", icon: Icons.Terminal },
  ];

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
        {/* Logo (Acts as About) */}
        <Link
          href="/"
          className="hidden md:block text-lg font-semibold pl-3 pr-2 tracking-tight transition-opacity hover:opacity-70"
          onClick={() => {
            setHash("");
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
        >
          AJ<span className="text-neutral-400">.</span>
        </Link>

        {/* Links */}
        <div className="flex items-center gap-1">
          {NavLinks.map((l) => {
            // Logic to determine if the link is active
            const isActive =
              (l.href === "/" && pathname === "/" && (!hash || hash === "#")) ||
              (l.href !== "/" &&
                l.href.startsWith("/#") &&
                pathname === "/" &&
                hash === l.href.replace("/", "")) ||
              (l.href !== "/" && !l.href.startsWith("/#") && pathname === l.href);

            return (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => {
                  if (l.href.startsWith("/#")) {
                    setHash(l.href.replace("/", ""));
                  } else if (l.href === "/") {
                    setHash("");
                  }
                }}
                className={cn(
                  "px-4 py-2 rounded-full text-sm font-medium transition-all duration-200",
                  "hover:scale-[1.03] hover:bg-white/40 dark:hover:bg-neutral-800/40",
                  isActive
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
        >
          <Icons.Sun className="w-5 h-5 rotate-0 scale-100 dark:-rotate-90 dark:scale-0 transition-all absolute" />
          <Icons.Moon className="w-5 h-5 rotate-90 scale-0 dark:rotate-0 dark:scale-100 transition-all absolute" />
        </button>
      </nav>
    </div>
  );
}

