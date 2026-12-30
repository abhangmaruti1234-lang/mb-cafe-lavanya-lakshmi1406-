import { useState } from "react";
import { Menu, Phone, X } from "lucide-react";
import {
  CAFE_IMAGES,
  CAFE_INFO,
  MOBILE_NAV_LINKS,
  NAV_LINKS,
} from "../data/cafeData";
import { SafeImage } from "./SafeImage";

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-light-surface/95 backdrop-blur-md border-b border-light-outline-variant/60">
      <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4 md:gap-8">
        {/* Zone 1: Brand */}
        <a
          href="#home"
          onClick={() => setMenuOpen(false)}
          className="flex items-center gap-2.5 shrink-0 whitespace-nowrap"
        >
          <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-golden-amber shrink-0 bg-light-surface-card">
            <SafeImage
              src={CAFE_IMAGES.logo}
              alt="MB's Cafe original logo"
              loading="eager"
              className="w-full h-full object-cover scale-110"
              fallbackLabel="MB's"
            />
          </div>
          <div className="flex flex-col leading-tight">
            <span className="font-title text-[17px] font-semibold text-espresso whitespace-nowrap">
              {CAFE_INFO.name}
            </span>
            <span className="md:hidden font-marathi text-[12px] text-light-on-surface-variant whitespace-nowrap">
              {CAFE_INFO.marathiName} • {CAFE_INFO.city}
            </span>
          </div>
        </a>

        {/* Zone 2: Desktop Navigation */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-6 text-sm font-medium text-light-on-surface-variant"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap shrink-0 hover:text-espresso underline-offset-4 hover:underline transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Primary Action + Mobile Controls */}
        <div className="flex items-center gap-2 shrink-0">
          <a
            href={CAFE_INFO.phoneHref}
            aria-label={`Call ${CAFE_INFO.name}`}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-full bg-light-surface-card text-light-secondary border border-light-outline-variant hover:bg-teal-tint/60 transition-colors"
          >
            <Phone className="w-4 h-4" aria-hidden="true" />
          </a>

          <a
            href="#reservation"
            className="inline-flex items-center justify-center rounded-full bg-light-accent text-light-on-accent px-4 py-2 text-[13px] md:text-sm font-medium hover:opacity-90 active:scale-95 transition-all whitespace-nowrap shrink-0 min-h-[40px]"
          >
            <span className="md:hidden">Reserve</span>
            <span className="hidden md:inline">Reserve a Table</span>
          </a>

          <button
            type="button"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-full bg-light-surface-card text-espresso border border-light-outline-variant hover:bg-light-surface-container transition-colors cursor-pointer"
          >
            {menuOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {menuOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label="Mobile Navigation"
          className="md:hidden bg-light-surface-card border-t border-light-outline-variant/60 px-6 py-4 flex flex-col gap-1 shadow-lg"
        >
          {MOBILE_NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="py-2.5 text-[15px] font-medium text-light-on-surface-variant hover:text-espresso border-b border-light-outline-variant/25 last:border-b-0 transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
