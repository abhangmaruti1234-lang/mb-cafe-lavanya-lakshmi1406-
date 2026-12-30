import { useEffect, useState } from "react";
import {
  Instagram,
  MapPin,
  MessageCircle,
  Navigation,
  Palette,
  Phone,
  Play,
  UtensilsCrossed,
} from "lucide-react";
import { Header } from "./components/Header";
import { Lightbox } from "./components/Lightbox";
import { LiveVideoReels } from "./components/LiveVideoReels";
import { MenuSection } from "./components/MenuSection";
import { ReservationSection } from "./components/ReservationSection";
import { SafeImage } from "./components/SafeImage";
import { ThemeSwitcher } from "./components/ThemeSwitcher";
import {
  CAFE_IMAGES,
  CAFE_INFO,
  CAFE_THEMES,
  GALLERY_ITEMS,
  MARQUEE_HIGHLIGHTS,
  MENU_CARD_PHOTOS,
  OPENING_HOURS,
  buildWhatsAppUrl,
  type ThemeId,
} from "./data/cafeData";
import { useScrollReveal } from "./hooks/useScrollReveal";

const THEME_STORAGE_KEY = "mbs_cafe_theme";

function loadSavedTheme(): ThemeId {
  try {
    const saved = window.localStorage.getItem(THEME_STORAGE_KEY) as ThemeId | null;
    if (saved && CAFE_THEMES.some((t) => t.id === saved)) {
      return saved;
    }
  } catch {
    // Ignore storage read errors
  }
  return "walnut";
}

export default function App() {
  const [theme, setTheme] = useState<ThemeId>(() => loadSavedTheme());
  const [pulseKey, setPulseKey] = useState(0);
  const [pulseColor, setPulseColor] = useState("#E65B32");
  const [lightboxMode, setLightboxMode] = useState<"gallery" | "menu" | null>(null);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [prefillNotes, setPrefillNotes] = useState("");
  const [prefillNonce, setPrefillNonce] = useState(0);

  const aboutReveal = useScrollReveal<HTMLElement>();
  const galleryReveal = useScrollReveal<HTMLElement>();
  const reservationReveal = useScrollReveal<HTMLElement>();

  const todayDayIndex = new Date().getDay();

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Ignore storage write errors
    }
  }, [theme]);

  const applyTheme = (nextTheme: ThemeId) => {
    if (nextTheme === theme) return;
    const found = CAFE_THEMES.find((t) => t.id === nextTheme);
    if (found) {
      setPulseColor(found.swatchAccent);
      setPulseKey((k) => k + 1);
    }
    setTheme(nextTheme);
  };

  const cycleTheme = () => {
    const currentIdx = CAFE_THEMES.findIndex((t) => t.id === theme);
    const next = CAFE_THEMES[(currentIdx + 1) % CAFE_THEMES.length];
    applyTheme(next.id);
  };

  const openGalleryLightbox = (index: number) => {
    setLightboxMode("gallery");
    setLightboxIndex(index);
  };

  const openMenuLightbox = (index: number) => {
    setLightboxMode("menu");
    setLightboxIndex(index);
  };

  const closeLightbox = () => {
    setLightboxMode(null);
    setLightboxIndex(null);
  };

  const handleCelebrationEnquiry = () => {
    setPrefillNotes("Birthday / group celebration table enquiry.");
    setPrefillNonce((n) => n + 1);
    const target = document.getElementById("reservation");
    target?.scrollIntoView({ behavior: "smooth" });
  };

  const activeLightboxItems =
    lightboxMode === "menu" ? MENU_CARD_PHOTOS : GALLERY_ITEMS;

  return (
    <div className="min-h-screen bg-light-surface text-light-on-surface flex flex-col relative overflow-x-clip">
      {/* Subtle Theme Change Pulse Wave */}
      {pulseKey > 0 && (
        <div
          key={pulseKey}
          aria-hidden="true"
          className="pointer-events-none fixed bottom-8 left-8 z-50 h-40 w-40 rounded-full animate-theme-pulse"
          style={{ backgroundColor: pulseColor }}
        />
      )}

      <Header />

      <main className="flex-1 flex flex-col">
        {/* HERO SECTION */}
        <section
          id="home"
          className="max-w-6xl w-full mx-auto px-6 lg:px-8 pt-8 pb-12 sm:py-16 lg:py-20"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-6 flex flex-col gap-5 animate-panel-enter">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center text-[13px] font-medium text-light-accent bg-orange-tint px-3.5 py-1.5 rounded-full border border-cafe-orange/25">
                  {CAFE_INFO.area}
                </span>
                <button
                  type="button"
                  onClick={cycleTheme}
                  className="inline-flex items-center gap-1.5 text-[12px] font-medium text-light-secondary bg-teal-tint px-3 py-1.5 rounded-full border border-light-secondary/20 hover:scale-105 active:scale-95 transition-transform cursor-pointer"
                >
                  <Palette className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>Tap to Change Colors</span>
                </button>
              </div>

              <h1 className="font-display text-[36px] sm:text-[48px] lg:text-[56px] leading-[1.12] tracking-[-0.02em] font-bold text-espresso text-balance">
                {CAFE_INFO.tagline}
              </h1>

              <p className="font-body text-base sm:text-lg text-light-on-surface-variant leading-relaxed max-w-lg text-pretty">
                {CAFE_INFO.heroDescription}
              </p>

              {/* Arched local interior photo on mobile */}
              <div className="lg:hidden rounded-t-full rounded-b-[24px] overflow-hidden bg-walnut-brown p-2 shadow-lg">
                <div className="aspect-[4/3.6] w-full rounded-t-full rounded-b-[16px] overflow-hidden">
                  <SafeImage
                    src={CAFE_IMAGES.heroInterior}
                    alt="MB's Cafe glowing arches and turquoise seating"
                    loading="eager"
                    className="w-full h-full object-cover"
                    fallbackLabel="MB's Cafe Interior"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 sm:flex sm:flex-wrap gap-3 pt-1">
                <a
                  href="#menu"
                  className="inline-flex items-center justify-center gap-2 min-h-[48px] rounded-full bg-light-secondary text-light-on-secondary px-5 py-3 text-sm font-medium hover:opacity-90 active:scale-[0.98] transition-all whitespace-nowrap"
                >
                  <UtensilsCrossed className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Explore Menu</span>
                </a>
                <a
                  href="#reels"
                  className="inline-flex items-center justify-center gap-2 min-h-[48px] rounded-full bg-light-accent text-light-on-accent px-5 py-3 text-sm font-medium hover:opacity-90 active:scale-[0.98] transition-all whitespace-nowrap"
                >
                  <Play className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Watch Live Reels</span>
                </a>
              </div>

              <a
                href={buildWhatsAppUrl(
                  "Hello MB's Cafe, I would like to enquire about visiting."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 min-h-[46px] sm:self-start rounded-full bg-light-surface-card text-espresso border border-light-outline px-6 py-2.5 text-sm font-medium hover:bg-light-surface-container transition-colors whitespace-nowrap"
              >
                <MessageCircle
                  className="w-4 h-4 text-light-secondary shrink-0"
                  aria-hidden="true"
                />
                <span>Chat on WhatsApp</span>
              </a>
            </div>

            {/* Desktop Arched Hero Visual with gentle ambient float */}
            <div className="hidden lg:block lg:col-span-6">
              <div className="animate-float-slow rounded-t-full rounded-b-[28px] overflow-hidden bg-walnut-brown p-3 shadow-2xl max-w-lg ml-auto">
                <div className="aspect-[4/4.3] w-full rounded-t-full rounded-b-[20px] overflow-hidden">
                  <SafeImage
                    src={CAFE_IMAGES.heroInterior}
                    alt="MB's Cafe glowing arches and turquoise seating"
                    loading="eager"
                    className="w-full h-full object-cover"
                    fallbackLabel="MB's Cafe Interior"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ANIMATED HIGHLIGHTS MARQUEE */}
        <div
          aria-hidden="true"
          className="bg-walnut-brown text-warm-cream py-3 overflow-hidden border-y border-golden-amber/20"
        >
          <div className="animate-marquee">
            {[...MARQUEE_HIGHLIGHTS, ...MARQUEE_HIGHLIGHTS].map((label, i) => (
              <span
                key={`${label}-${i}`}
                className="mx-6 text-sm font-medium tracking-wide whitespace-nowrap inline-flex items-center gap-6"
              >
                <span>{label}</span>
                <span className="text-golden-amber">·</span>
              </span>
            ))}
          </div>
        </div>

        {/* ABOUT SECTION */}
        <section
          id="about"
          ref={aboutReveal.ref}
          className={`bg-light-surface-container-low py-14 sm:py-20 reveal ${
            aboutReveal.isVisible ? "reveal-visible" : ""
          }`}
        >
          <div className="max-w-6xl mx-auto px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-5 order-2 lg:order-1 grid grid-cols-2 gap-3">
              <div className="rounded-[24px] overflow-hidden aspect-[3/4] bg-light-surface-card shadow-md col-span-2 sm:col-span-1">
                <SafeImage
                  src={CAFE_IMAGES.realInterior}
                  alt="Real MB's Cafe corridor with illuminated arches and turquoise seating"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  fallbackLabel="Cafe Interior"
                />
              </div>
              <div className="rounded-[24px] overflow-hidden aspect-[3/4] bg-light-surface-card shadow-md col-span-2 sm:col-span-1 sm:translate-y-6">
                <SafeImage
                  src={CAFE_IMAGES.signCounter}
                  alt="MB's Cafe Management Brother's illuminated counter wall"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  fallbackLabel="MB's Cafe Counter"
                />
              </div>
            </div>

            <div className="lg:col-span-7 order-1 lg:order-2 flex flex-col gap-4">
              <span className="text-[13px] font-medium text-light-secondary tracking-wide">
                About MB's Cafe
              </span>
              <h2 className="font-headline text-[28px] sm:text-[38px] leading-[1.2] font-bold text-espresso text-balance">
                {CAFE_INFO.aboutHeading}
              </h2>
              <p className="font-body text-base sm:text-lg text-light-on-surface-variant leading-relaxed max-w-xl">
                {CAFE_INFO.aboutDescription}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 mt-2 border-t border-light-outline-variant/60">
                <div>
                  <p className="font-title text-base font-semibold text-espresso">
                    Fresh Kitchen
                  </p>
                  <p className="text-sm text-light-on-surface-variant mt-0.5">
                    8-inch pizzas, half-half combos, momos, pav bhaji &amp; sandwiches.
                  </p>
                </div>
                <div>
                  <p className="font-title text-base font-semibold text-espresso">
                    Signature Sips
                  </p>
                  <p className="text-sm text-light-on-surface-variant mt-0.5">
                    Thick cold coffees, mocktails, shakes &amp; Pune-style mastani.
                  </p>
                </div>
                <div>
                  <p className="font-title text-base font-semibold text-espresso">
                    Group Ready
                  </p>
                  <p className="text-sm text-light-on-surface-variant mt-0.5">
                    Cosy seating with custom neon birthday backdrops.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* OFFICIAL INTERACTIVE MENU */}
        <MenuSection onOpenMenuCard={openMenuLightbox} />

        {/* LIVE WORKING VIDEO REELS (ALL 7 VIDEOS) */}
        <div className="bg-light-surface-container-low">
          <LiveVideoReels />
        </div>

        {/* FULL GALLERY & CELEBRATIONS */}
        <section
          id="gallery"
          ref={galleryReveal.ref}
          className={`bg-walnut-brown text-warm-cream py-14 sm:py-20 reveal ${
            galleryReveal.isVisible ? "reveal-visible" : ""
          }`}
        >
          <div className="max-w-6xl mx-auto px-6 lg:px-8 flex flex-col gap-6 sm:gap-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
              <div className="flex flex-col gap-1">
                <span className="text-[13px] font-medium text-band-muted tracking-wide">
                  Ambience, Food &amp; Celebrations
                </span>
                <h2 className="font-headline text-[28px] sm:text-[38px] leading-[1.2] font-bold text-warm-cream">
                  Inside MB's Cafe
                </h2>
              </div>
              <p className="text-sm text-warm-cream/85 tabular-nums">
                {GALLERY_ITEMS.length} real photos · Tap any photo to enlarge
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
              {GALLERY_ITEMS.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => openGalleryLightbox(idx)}
                  className="group relative aspect-[3/4] rounded-2xl overflow-hidden bg-black/25 text-left focus-visible:ring-2 focus-visible:ring-golden-amber cursor-pointer"
                >
                  <SafeImage
                    src={item.src}
                    alt={item.alt}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    fallbackLabel={item.category}
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent p-3 pt-10 opacity-100 sm:opacity-0 sm:group-hover:opacity-100 sm:group-focus-visible:opacity-100 transition-opacity duration-200">
                    <span className="text-xs font-medium text-white">
                      {item.category}
                    </span>
                  </div>
                </button>
              ))}
            </div>

            <div
              id="celebrations"
              className="bg-light-surface-card text-espresso rounded-[24px] p-5 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-4 mt-2 shadow-lg"
            >
              <div className="flex flex-col gap-1">
                <h3 className="font-title text-[20px] sm:text-[24px] font-semibold text-espresso">
                  Make Your Special Moments Memorable.
                </h3>
                <p className="text-sm sm:text-base text-light-on-surface-variant text-balance">
                  Surprise birthday balloon arches, neon lights, cake tables, and group reservations in Chakan.
                </p>
              </div>
              <button
                type="button"
                onClick={handleCelebrationEnquiry}
                className="inline-flex items-center justify-center min-h-[48px] rounded-full bg-light-accent text-light-on-accent px-6 py-3 text-sm font-medium hover:opacity-90 active:scale-95 transition-all whitespace-nowrap shrink-0 cursor-pointer"
              >
                Enquire Now
              </button>
            </div>
          </div>
        </section>

        {/* RESERVATION + HOURS & LOCATION */}
        <section
          id="reservation"
          ref={reservationReveal.ref}
          className={`bg-light-surface py-14 sm:py-20 reveal ${
            reservationReveal.isVisible ? "reveal-visible" : ""
          }`}
        >
          <div className="max-w-6xl mx-auto px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-6">
              <ReservationSection
                prefillNotes={prefillNotes}
                prefillNonce={prefillNonce}
              />
            </div>

            <div id="contact" className="lg:col-span-6 flex flex-col gap-6">
              <div className="flex flex-col gap-3">
                <h2 className="font-headline text-[22px] sm:text-[26px] font-semibold text-espresso">
                  Opening Hours
                </h2>
                <div className="bg-light-surface-card rounded-[24px] p-5 border border-light-outline-variant/50 flex flex-col gap-1 text-sm">
                  {OPENING_HOURS.map((row) => {
                    const isToday = row.dayIndex === todayDayIndex;
                    return (
                      <div
                        key={row.day}
                        className={`flex justify-between items-center gap-2 py-2 px-2.5 rounded-lg ${
                          row.isSpecial
                            ? "bg-amber-tint border border-golden-amber/50 my-0.5"
                            : "border-b border-light-outline-variant/30 last:border-b-0"
                        }`}
                      >
                        <span
                          className={`${
                            row.isSpecial || isToday
                              ? "font-semibold text-espresso"
                              : "text-light-on-surface-variant"
                          }`}
                        >
                          {row.day}
                          {row.note ? ` (${row.note})` : ""}
                          {isToday ? " · Today" : ""}
                        </span>
                        <span
                          className={`font-medium tabular-nums shrink-0 ${
                            row.isSpecial ? "text-light-accent" : "text-espresso"
                          }`}
                        >
                          {row.hours}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="flex flex-col gap-3">
                <h2 className="font-headline text-[22px] sm:text-[26px] font-semibold text-espresso">
                  Location &amp; Contact
                </h2>
                <div className="bg-light-surface-card rounded-[24px] p-5 border border-light-outline-variant/50 flex flex-col gap-2.5 text-sm text-light-on-surface-variant leading-relaxed">
                  <p>
                    <strong className="text-espresso font-semibold">
                      Address:{" "}
                    </strong>
                    {CAFE_INFO.address}
                  </p>
                  <p>
                    <strong className="text-espresso font-semibold">
                      Phone / WhatsApp:{" "}
                    </strong>
                    <a
                      href={CAFE_INFO.phoneHref}
                      className="text-light-secondary font-medium tabular-nums hover:underline"
                    >
                      {CAFE_INFO.phoneDisplay}
                    </a>
                  </p>
                  <p>
                    <strong className="text-espresso font-semibold">
                      Instagram:{" "}
                    </strong>
                    <a
                      href={CAFE_INFO.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-light-secondary font-medium hover:underline"
                    >
                      {CAFE_INFO.instagramHandle}
                    </a>
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <a
                    href={CAFE_INFO.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 min-h-[44px] rounded-full bg-light-primary text-light-on-primary py-2.5 px-3 text-[13px] font-medium hover:opacity-90 transition-opacity whitespace-nowrap"
                  >
                    <Navigation className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Get Directions</span>
                  </a>
                  <a
                    href={CAFE_INFO.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 min-h-[44px] rounded-full bg-light-accent text-light-on-accent py-2.5 px-3 text-[13px] font-medium hover:opacity-90 transition-opacity whitespace-nowrap"
                  >
                    <MapPin className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>View Location</span>
                  </a>
                  <a
                    href={CAFE_INFO.phoneHref}
                    className="inline-flex items-center justify-center gap-1.5 min-h-[44px] rounded-full bg-light-surface-container text-espresso py-2.5 px-3 text-[13px] font-medium hover:bg-light-surface-container-high transition-colors whitespace-nowrap tabular-nums"
                  >
                    <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span className="sm:hidden">Call Café</span>
                    <span className="hidden sm:inline">Call {CAFE_INFO.phoneDisplay}</span>
                  </a>
                  <a
                    href={CAFE_INFO.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 min-h-[44px] rounded-full bg-light-secondary text-light-on-secondary py-2.5 px-3 text-[13px] font-medium hover:opacity-90 transition-opacity whitespace-nowrap"
                  >
                    <Instagram className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Instagram</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER WITH COLOR THEME SWATCHES */}
      <footer className="bg-footer-bg text-footer-ink px-6 pt-10 pb-24 sm:pb-12 text-center flex flex-col items-center gap-3">
        <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-golden-amber bg-white">
          <SafeImage
            src={CAFE_IMAGES.logo}
            alt="MB's Cafe logo"
            className="w-full h-full object-cover scale-105"
            fallbackLabel="MB's"
          />
        </div>
        <p className="font-title text-lg font-semibold">
          {CAFE_INFO.name} •{" "}
          <span className="font-marathi text-golden-amber">
            {CAFE_INFO.marathiName}
          </span>
        </p>
        <p className="text-sm text-footer-ink/80 max-w-md">
          {CAFE_INFO.shortAddress}
        </p>

        {/* Inline Color Theme Picker */}
        <div className="flex items-center gap-2 py-1">
          {CAFE_THEMES.map((t) => {
            const active = t.id === theme;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => applyTheme(t.id)}
                aria-label={`Switch to ${t.name} color theme`}
                title={t.name}
                className={`h-7 w-7 rounded-full overflow-hidden border-2 transition-transform hover:scale-110 cursor-pointer flex ${
                  active ? "border-golden-amber scale-110" : "border-white/30"
                }`}
              >
                <span className="w-1/2 h-full" style={{ backgroundColor: t.swatchPrimary }} />
                <span className="w-1/2 h-full" style={{ backgroundColor: t.swatchAccent }} />
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap justify-center gap-4 text-[13px] font-medium text-golden-amber tabular-nums">
          <a href={CAFE_INFO.phoneHref} className="hover:underline">
            {CAFE_INFO.phoneDisplay}
          </a>
          <a
            href={CAFE_INFO.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:underline"
          >
            Location
          </a>
          <a
            href={CAFE_INFO.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:underline"
          >
            {CAFE_INFO.instagramHandle}
          </a>
        </div>
        <p className="text-xs text-footer-ink/70 mt-1">
          © 2026 {CAFE_INFO.name}, {CAFE_INFO.city}.
        </p>
      </footer>

      {/* Floating Click-to-Change Theme Switcher */}
      <ThemeSwitcher
        activeTheme={theme}
        onSelectTheme={applyTheme}
        onCycleTheme={cycleTheme}
      />

      {/* Floating WhatsApp Button */}
      <a
        href={buildWhatsAppUrl("Hello MB's Cafe, I have an enquiry.")}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp MB's Cafe"
        className="fixed bottom-5 right-5 z-40 w-12 h-12 rounded-full bg-light-secondary text-light-on-secondary shadow-xl flex items-center justify-center hover:scale-105 active:scale-95 transition-transform"
      >
        <MessageCircle className="w-5 h-5" aria-hidden="true" />
      </a>

      {/* Lightbox Viewer (Gallery & Menu Cards) */}
      <Lightbox
        items={activeLightboxItems}
        activeIndex={lightboxIndex}
        onClose={closeLightbox}
        onChangeIndex={(nextIndex) => setLightboxIndex(nextIndex)}
      />
    </div>
  );
}
