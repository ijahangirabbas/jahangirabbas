"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { HEADER_VERSES } from "@/features/portfolio/data/verses";
import { ThemeToggle } from "./theme-toggle";
import { SoundToggle } from "./sound-toggle";
import { Command, Feather, Menu, X } from "lucide-react";
import { USER } from "@/features/portfolio/data/user";
import { JamLogoMark } from "./jam-logo-mark";
import { cn } from "@/lib/utils";
import { SITE_CONTAINER } from "@/lib/layout";

const NAV_LINKS = [
  { href: "/projects", label: "Projects" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
  { href: "/verses", label: "Verses" },
] as const;

interface SiteHeaderProps {
  onOpenCommandMenu?: () => void;
}

export function SiteHeader({ onOpenCommandMenu }: SiteHeaderProps) {
  const pathname = usePathname();
  const [verseIndex, setVerseIndex] = useState(0);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setVerseIndex((prev) => (prev + 1) % HEADER_VERSES.length);
    }, 9000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMobileOpen(false);
    };

    document.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const currentVerse = HEADER_VERSES[verseIndex];

  return (
    <header className="sticky top-0 z-50 max-w-screen bg-background px-2">
      <div className="screen-line-bottom bg-muted/40 py-1.5 text-center text-xs text-muted-foreground">
        <div className={cn(SITE_CONTAINER, "flex items-center justify-center gap-2 border-x border-line px-4")}>
          <Feather className="size-3 shrink-0 text-muted-foreground" />
          <span className="truncate italic font-serif text-foreground/90">
            &ldquo;{currentVerse.text}&rdquo;
          </span>
          <span className="hidden text-line sm:inline">•</span>
          <span className="hidden text-[10px] uppercase tracking-wider font-mono text-muted-foreground/80 sm:inline">
            {currentVerse.reference}
          </span>
        </div>
      </div>

      <div className={cn(SITE_CONTAINER, "screen-line-top screen-line-bottom flex h-(--header-height) items-center justify-between gap-2 border-x border-line px-2 sm:gap-4")}>
        <Link href="/" className="flex items-center gap-2.5 group" aria-label="Home">
          <JamLogoMark className="size-8 group-hover:scale-105 transition-transform" />
          <span className="text-sm font-semibold tracking-tight text-foreground group-hover:text-primary transition-colors">
            {USER.displayName}
          </span>
        </Link>

        <nav className="hidden items-center gap-4 md:flex" aria-label="Primary">
          {NAV_LINKS.map((item) => {
            const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "text-xs transition-colors",
                  item.href === "/verses" && "font-serif italic",
                  active
                    ? "text-foreground"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenCommandMenu}
            className="flex items-center gap-1.5 border border-line bg-muted/50 px-2.5 py-1 text-xs text-muted-foreground hover:border-foreground/30 hover:text-foreground transition-all"
            aria-label="Open Command Menu"
          >
            <Command className="size-3.5" />
            <span className="hidden sm:inline font-mono text-[10px]">Cmd+K</span>
          </button>
          <SoundToggle />
          <ThemeToggle />
          <button
            type="button"
            className="inline-flex size-8 items-center justify-center border border-line text-muted-foreground hover:bg-muted hover:text-foreground md:hidden"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav"
            onClick={() => setMobileOpen((open) => !open)}
          >
            {mobileOpen ? <X className="size-4" /> : <Menu className="size-4" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden">
          <button
            type="button"
            className="fixed inset-0 z-40 bg-black/50"
            aria-label="Close menu"
            onClick={() => setMobileOpen(false)}
          />
          <nav
            id="mobile-nav"
            aria-label="Mobile"
            className={cn(SITE_CONTAINER, "relative z-50 border-x border-b border-line bg-background")}
          >
            <ul className="flex flex-col">
              {NAV_LINKS.map((item) => {
                const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
                return (
                  <li key={item.href} className="border-t border-line">
                    <Link
                      href={item.href}
                      className={cn(
                        "block px-4 py-3 text-sm transition-colors",
                        item.href === "/verses" && "font-serif italic",
                        active
                          ? "bg-muted/40 text-foreground"
                          : "text-muted-foreground hover:bg-muted/30 hover:text-foreground"
                      )}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
        </div>
      )}
    </header>
  );
}
