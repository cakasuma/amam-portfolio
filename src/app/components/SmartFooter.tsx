"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { memo, useEffect, useMemo, useRef, useState } from "react";
import { FiBriefcase, FiEdit3, FiFileText, FiHome, FiMail } from "react-icons/fi";

import type { NavLabels } from "./nav-labels";

interface SmartFooterProps {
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

export const SmartFooter = memo(function SmartFooter({
  lng,
  navLabels,
}: SmartFooterProps) {
  const pathname = usePathname();
  const isHidden = useHideOnScroll(150);

  const navItems = useMemo(
    () => [
      { href: `/${lng}`, label: navLabels.home, Icon: FiHome },
      { href: `/${lng}/resume`, label: navLabels.resume, Icon: FiFileText },
      { href: `/${lng}/portfolio`, label: navLabels.portfolio, Icon: FiBriefcase },
      { href: `/${lng}/blog`, label: navLabels.blog, Icon: FiEdit3 },
      { href: `/${lng}/contact`, label: navLabels.contact, Icon: FiMail },
    ],
    [lng, navLabels]
  );

  // A floating dock rather than a full-width bar: it leaves the page edges
  // visible, and the active destination is filled with the accent.
  return (
    <nav
      className={`fixed inset-x-3 bottom-[calc(0.75rem+env(safe-area-inset-bottom))] md:hidden z-50 smart-bar-transition ${
        isHidden ? "footer-nav-hidden" : ""
      }`}
      role="navigation"
      aria-label="Mobile navigation"
    >
      <div className="flex justify-between gap-1 rounded-2xl border border-glass-border bg-glass-bg p-1.5 shadow-[0_10px_30px_-12px_rgba(0,0,0,0.5)] backdrop-blur-xl">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              prefetch={true}
              className={`flex min-h-12 flex-1 flex-col items-center justify-center gap-1 rounded-xl px-1 py-1.5 text-[11px] font-medium transition-colors duration-150 active:scale-95 ${
                isActive
                  ? "bg-[var(--nav-active-bg)] text-[var(--nav-active-text)]"
                  : "text-text-secondary"
              }`}
              aria-current={isActive ? "page" : undefined}
            >
              <item.Icon aria-hidden="true" className="h-5 w-5" />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
});
