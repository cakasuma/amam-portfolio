"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { LanguageSwitcher } from "./LanguageSwitcher";
import ThemeSwitcher from "./ThemeSwitcher";
import { memo, useEffect, useMemo, useRef, useState } from "react";

import type { NavLabels } from "./nav-labels";

interface SmartHeaderProps {
  lng: string;
  /** Resolved on the server. See the note in `[lng]/layout.tsx`. */
  navLabels: NavLabels;
}

function useHideOnScroll(threshold: number = 150) {
  const [isHidden, setIsHidden] = useState(false);
  const lastY = useRef(0);
  const ticking = useRef(false);

  useEffect(() => {
    lastY.current = window.scrollY;
    const onScroll = () => {
      if (ticking.current) return;
      ticking.current = true;
      requestAnimationFrame(() => {
        const y = window.scrollY;
        const prev = lastY.current;
        if (y > prev && y > threshold) {
          setIsHidden((h) => (h ? h : true));
        } else if (y < prev) {
          setIsHidden((h) => (h ? false : h));
        }
        lastY.current = y;
        ticking.current = false;
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [threshold]);

  return isHidden;
}

export const SmartHeader = memo(function SmartHeader({
  lng,
  navLabels,
}: SmartHeaderProps) {
  const pathname = usePathname();
  const isHidden = useHideOnScroll(150);

  const navItems = useMemo(
    () => [
      { href: `/${lng}`, label: navLabels.home, ariaLabel: "Navigate to home page" },
      { href: `/${lng}/resume`, label: navLabels.resume, ariaLabel: "View my resume and experience" },
      { href: `/${lng}/portfolio`, label: navLabels.portfolio, ariaLabel: "Browse my portfolio projects" },
      { href: `/${lng}/blog`, label: navLabels.blog, ariaLabel: "Read my blog posts" },
      { href: `/${lng}/contact`, label: navLabels.contact, ariaLabel: "Get in touch with me" },
    ],
    [lng, navLabels]
  );

  // A floating glass bar: the wordmark on the left, the five destinations in
  // a pill in the middle (desktop only; phones get the bottom dock), and the
  // language and theme switches on the right.
  return (
    <header
      className={`sticky top-0 left-0 right-0 z-50 px-3 pt-3 md:px-4 smart-bar-transition ${
        isHidden ? "header-hidden" : ""
      }`}
      role="banner"
    >
      <nav
        className="max-w-6xl mx-auto flex items-center justify-between gap-3 rounded-2xl border border-glass-border bg-glass-bg px-3 py-2 shadow-[0_10px_30px_-18px_rgba(0,0,0,0.5)] backdrop-blur-xl"
        role="navigation"
        aria-label="Main navigation"
      >
        <Link
          href={`/${lng}`}
          prefetch={true}
          className="group flex min-h-11 items-center gap-2 rounded-xl px-2 font-mono text-base font-semibold tracking-tight text-foreground"
          aria-label="Mustofa Amami - Home"
        >
          <span
            aria-hidden="true"
            className="flex h-8 w-8 items-center justify-center rounded-lg bg-foreground text-sm text-background transition-transform duration-200 group-hover:-rotate-6"
          >
            ma
          </span>
          <span aria-hidden="true" className="hidden sm:inline">
            amam<span className="text-signal">.</span>
          </span>
        </Link>

        <div className="hidden md:flex items-center gap-1 rounded-xl p-1">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                prefetch={true}
                className={`relative rounded-lg px-4 py-2 text-sm font-medium transition-colors duration-150 ${
                  isActive
                    ? "bg-[var(--nav-active-bg)] text-[var(--nav-active-text)]"
                    : "text-text-secondary hover:bg-[var(--nav-hover-bg)] hover:text-foreground"
                }`}
                aria-label={item.ariaLabel}
                aria-current={isActive ? "page" : undefined}
              >
                {item.label}
              </Link>
            );
          })}
        </div>

        <div className="flex items-center gap-2">
          <LanguageSwitcher lng={lng} />
          <ThemeSwitcher />
        </div>
      </nav>
    </header>
  );
});
