import { useMemo, useState } from "react";
import { Image as ImageIcon, MessageCircle, Search, X } from "lucide-react";
import {
  MENU_CARD_PHOTOS,
  MENU_CATEGORIES,
  buildWhatsAppUrl,
  type MenuCategory,
} from "../data/cafeData";

interface MenuSectionProps {
  onOpenMenuCard: (index: number) => void;
}

export function MenuSection({ onOpenMenuCard }: MenuSectionProps) {
  const [activeCategoryId, setActiveCategoryId] = useState<string>(MENU_CATEGORIES[0].id);
  const [searchQuery, setSearchQuery] = useState("");

  const trimmedQuery = searchQuery.trim().toLowerCase();

  const activeCategory: MenuCategory =
    MENU_CATEGORIES.find((cat) => cat.id === activeCategoryId) ?? MENU_CATEGORIES[0];

  const matchingCardIndex = MENU_CARD_PHOTOS.findIndex(
    (card) => card.src === activeCategory.cardImage
  );

  const searchResults = useMemo(() => {
    if (!trimmedQuery) return [];
    return MENU_CATEGORIES.flatMap((category) =>
      category.items
        .filter((item) => {
          const haystack = `${item.marathiName} ${item.englishNote ?? ""} ${category.heading} ${category.tabLabel}`.toLowerCase();
          return haystack.includes(trimmedQuery);
        })
        .map((item) => ({ item, category }))
    );
  }, [trimmedQuery]);

  return (
    <section id="menu" className="py-14 sm:py-20 bg-light-surface">
      <div className="max-w-6xl mx-auto px-6 lg:px-8 flex flex-col gap-6 sm:gap-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="flex flex-col gap-1.5">
            <span className="text-[13px] font-medium text-light-accent tracking-wide">
              Official MB's Cafe Menu
            </span>
            <h2 className="font-headline text-[28px] sm:text-[36px] leading-[1.2] font-bold text-espresso text-balance">
              Crafted for Every Craving
            </h2>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 w-full md:w-auto">
            <div className="relative w-full md:w-72">
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-light-outline"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search momos, pizza, पनीर..."
                aria-label="Search menu items"
                className="w-full min-h-[44px] rounded-full bg-light-surface-card border border-light-outline-variant pl-10 pr-9 py-2 text-sm text-espresso placeholder:text-light-outline/80 focus:border-light-secondary transition-colors"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  aria-label="Clear search"
                  className="absolute right-2 top-1/2 -translate-y-1/2 inline-flex h-8 w-8 items-center justify-center rounded-full text-light-outline hover:text-espresso cursor-pointer"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              )}
            </div>

            <button
              type="button"
              onClick={() => onOpenMenuCard(matchingCardIndex >= 0 ? matchingCardIndex : 0)}
              className="inline-flex items-center justify-center gap-1.5 min-h-[44px] rounded-full bg-light-surface-container text-espresso border border-light-outline-variant/60 px-4 py-2 text-[13px] font-medium hover:bg-light-surface-container-high transition-colors whitespace-nowrap cursor-pointer"
            >
              <ImageIcon className="w-4 h-4 shrink-0 text-light-secondary" aria-hidden="true" />
              <span>Menu Cards</span>
            </button>
          </div>
        </div>

        {/* Category Tabs */}
        {!trimmedQuery && (
          <div
            role="tablist"
            aria-label="Menu categories"
            className="flex gap-2 overflow-x-auto no-scrollbar pb-1 -mx-6 px-6 lg:mx-0 lg:px-0 lg:flex-wrap"
          >
            {MENU_CATEGORIES.map((category) => {
              const isSelected = category.id === activeCategoryId;
              const isCombo = Boolean(category.isCombo);

              let buttonStyles =
                "bg-light-surface-container text-espresso hover:bg-light-surface-container-high";
              if (isSelected) {
                buttonStyles = isCombo
                  ? "bg-light-accent text-light-on-accent shadow-sm"
                  : "bg-light-primary text-light-on-primary shadow-sm";
              } else if (isCombo) {
                buttonStyles = "bg-orange-tint text-light-accent hover:bg-light-surface-high";
              }

              return (
                <button
                  key={category.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  aria-controls={`menu-panel-${category.id}`}
                  onClick={() => setActiveCategoryId(category.id)}
                  className={`shrink-0 whitespace-nowrap rounded-full px-4 py-2.5 text-[13px] font-medium transition-all duration-200 active:scale-95 cursor-pointer min-h-[42px] ${buttonStyles}`}
                >
                  {category.tabLabel}
                </button>
              );
            })}
          </div>
        )}

        {/* Search Results Panel */}
        {trimmedQuery ? (
          <div className="animate-panel-enter bg-light-surface-card rounded-[24px] border border-light-outline-variant/60 p-5 sm:p-8">
            <div className="flex items-center justify-between gap-2 pb-4 border-b border-light-outline-variant/40">
              <h3 className="font-title text-lg font-semibold text-espresso">
                Search results for "{searchQuery.trim()}"
              </h3>
              <span className="text-xs font-medium text-light-on-surface-variant tabular-nums">
                {searchResults.length} {searchResults.length === 1 ? "item" : "items"}
              </span>
            </div>

            {searchResults.length === 0 ? (
              <div className="py-10 text-center flex flex-col items-center gap-3">
                <p className="text-sm sm:text-base text-light-on-surface-variant max-w-md">
                  No exact menu match found. Check out our categories or ask us on WhatsApp.
                </p>
                <div className="flex flex-wrap justify-center gap-2">
                  <button
                    type="button"
                    onClick={() => setSearchQuery("")}
                    className="rounded-full bg-light-surface-container text-espresso px-4 py-2 text-sm font-medium hover:bg-light-surface-container-high transition-colors cursor-pointer"
                  >
                    View all categories
                  </button>
                  <a
                    href={buildWhatsAppUrl(
                      `Hello MB's Cafe, do you serve "${searchQuery.trim()}"?`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full bg-light-secondary text-light-on-secondary px-4 py-2 text-sm font-medium hover:opacity-90 transition-opacity"
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    <span>Ask on WhatsApp</span>
                  </a>
                </div>
              </div>
            ) : (
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-10 divide-y md:divide-y-0 divide-light-outline-variant/30 mt-2">
                {searchResults.map(({ item, category }) => (
                  <li
                    key={`${category.id}-${item.id}`}
                    className="py-3.5 flex items-start justify-between gap-4 md:border-b md:border-light-outline-variant/30"
                  >
                    <div className="min-w-0">
                      <p className="font-marathi text-[15px] font-medium text-espresso leading-snug">
                        {item.marathiName}
                      </p>
                      <p className="text-xs text-light-on-surface-variant mt-0.5">
                        <span>{item.englishNote}</span>
                        <span aria-hidden="true"> · </span>
                        <span className="text-light-secondary font-medium">
                          {category.tabLabel}
                        </span>
                      </p>
                    </div>
                    <div className="flex flex-col items-end shrink-0 tabular-nums pt-0.5">
                      {item.originalPrice && (
                        <span className="text-[11px] text-light-on-surface-variant line-through">
                          {item.originalPrice}
                        </span>
                      )}
                      <span className="font-label text-[15px] font-semibold text-light-accent">
                        {item.price}
                      </span>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>
        ) : (
          /* Active Category Panel */
          <div
            key={activeCategory.id}
            id={`menu-panel-${activeCategory.id}`}
            role="tabpanel"
            className={`animate-panel-enter rounded-[24px] p-5 sm:p-8 border ${
              activeCategory.isCombo
                ? "bg-orange-tint border-cafe-orange/35"
                : "bg-light-surface-card border-light-outline-variant/50"
            }`}
          >
            <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 pb-4 border-b border-light-outline-variant/40">
              <div className="flex flex-col gap-0.5">
                <h3 className="font-title text-[20px] sm:text-[22px] font-semibold text-espresso">
                  {activeCategory.heading}
                </h3>
                {activeCategory.subtitle && (
                  <p className="font-marathi text-[13px] font-medium text-light-on-surface-variant tabular-nums">
                    {activeCategory.subtitle}
                  </p>
                )}
              </div>

              {matchingCardIndex >= 0 && (
                <button
                  type="button"
                  onClick={() => onOpenMenuCard(matchingCardIndex)}
                  className="self-start sm:self-auto text-xs font-medium text-light-secondary underline underline-offset-4 hover:text-espresso transition-colors whitespace-nowrap cursor-pointer"
                >
                  View printed card
                </button>
              )}
            </div>

            {activeCategory.items.length > 0 && (
              <ul
                className={`mt-2 ${
                  activeCategory.isCombo
                    ? "grid grid-cols-1 md:grid-cols-2 gap-4 pt-3"
                    : "grid grid-cols-1 md:grid-cols-2 gap-x-10"
                }`}
              >
                {activeCategory.items.map((item) =>
                  activeCategory.isCombo ? (
                    <li
                      key={item.id}
                      className="rounded-2xl bg-light-surface-card border border-cafe-orange/30 p-4 sm:p-5 flex items-start justify-between gap-4 hover:-translate-y-0.5 transition-transform duration-200"
                    >
                      <div className="min-w-0 flex flex-col gap-1">
                        <span className="font-marathi text-[15px] font-semibold text-espresso leading-snug">
                          {item.marathiName}
                        </span>
                        {item.englishNote && (
                          <span className="text-xs text-light-on-surface-variant leading-relaxed">
                            {item.englishNote}
                          </span>
                        )}
                      </div>
                      <div className="flex flex-col items-end shrink-0 tabular-nums pt-0.5">
                        {item.originalPrice && (
                          <span className="text-xs text-light-on-surface-variant line-through">
                            {item.originalPrice}
                          </span>
                        )}
                        <span className="font-label text-base font-bold text-light-accent">
                          {item.price}
                        </span>
                      </div>
                    </li>
                  ) : (
                    <li
                      key={item.id}
                      className={`py-3 flex items-start justify-between gap-4 border-b border-light-outline-variant/30 ${
                        item.groupStart
                          ? "border-t md:border-t-0 border-light-outline-variant/40 pt-4 mt-1 md:mt-0 md:pt-3"
                          : ""
                      }`}
                    >
                      <div className="min-w-0">
                        <p className="font-marathi text-[15px] font-medium text-espresso leading-snug">
                          {item.marathiName}
                        </p>
                        {item.englishNote && (
                          <p className="text-xs text-light-on-surface-variant mt-0.5 leading-relaxed">
                            {item.englishNote}
                            {item.highlight ? ` · ${item.highlight}` : ""}
                          </p>
                        )}
                      </div>
                      <span className="font-label text-[15px] font-semibold text-light-accent tabular-nums shrink-0 pt-0.5">
                        {item.price}
                      </span>
                    </li>
                  )
                )}
              </ul>
            )}

            {activeCategory.notice && (
              <div className="mt-5 pt-4 border-t border-light-outline-variant/40 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <p className="text-sm text-light-on-surface-variant leading-relaxed max-w-2xl">
                  {activeCategory.notice}
                </p>
                <a
                  href={buildWhatsAppUrl(
                    `Hello MB's Cafe, could you please share today's ${activeCategory.heading} options and prices?`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 rounded-full bg-light-secondary text-light-on-secondary px-4 py-2 text-[13px] font-medium whitespace-nowrap shrink-0 hover:opacity-90 transition-opacity min-h-[40px]"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>Ask Prices</span>
                </a>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
