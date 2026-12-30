import { useEffect, useRef, useState } from "react";
import { Palette } from "lucide-react";
import { CAFE_THEMES, type ThemeId } from "../data/cafeData";

interface ThemeSwitcherProps {
  activeTheme: ThemeId;
  onSelectTheme: (theme: ThemeId) => void;
  onCycleTheme: () => void;
}

export function ThemeSwitcher({
  activeTheme,
  onSelectTheme,
  onCycleTheme,
}: ThemeSwitcherProps) {
  const [open, setOpen] = useState(false);
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const current =
    CAFE_THEMES.find((t) => t.id === activeTheme) ?? CAFE_THEMES[0];

  useEffect(() => {
    if (!open) return;
    const handleOutside = (event: MouseEvent) => {
      if (
        wrapperRef.current &&
        !wrapperRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    };
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleOutside);
    window.addEventListener("keydown", handleKey);
    return () => {
      document.removeEventListener("mousedown", handleOutside);
      window.removeEventListener("keydown", handleKey);
    };
  }, [open]);

  return (
    <div
      ref={wrapperRef}
      className="fixed bottom-5 left-5 z-40 flex flex-col items-start gap-2"
    >
      {open && (
        <div
          role="menu"
          aria-label="Choose cafe color theme"
          className="animate-panel-enter rounded-2xl bg-light-surface-card border border-light-outline-variant p-2 shadow-xl flex flex-col gap-1 min-w-[180px]"
        >
          {CAFE_THEMES.map((theme) => {
            const selected = theme.id === activeTheme;
            return (
              <button
                key={theme.id}
                type="button"
                role="menuitemradio"
                aria-checked={selected}
                onClick={() => {
                  onSelectTheme(theme.id);
                  setOpen(false);
                }}
                className={`flex items-center gap-2.5 px-3 py-2 rounded-xl text-left text-[13px] font-medium transition-colors cursor-pointer ${
                  selected
                    ? "bg-light-surface-container text-espresso"
                    : "text-light-on-surface-variant hover:bg-light-surface-container-low hover:text-espresso"
                }`}
              >
                <span
                  aria-hidden="true"
                  className="inline-flex h-5 w-5 shrink-0 rounded-full border border-light-outline-variant overflow-hidden"
                >
                  <span
                    className="w-1/2 h-full"
                    style={{ backgroundColor: theme.swatchPrimary }}
                  />
                  <span
                    className="w-1/2 h-full"
                    style={{ backgroundColor: theme.swatchAccent }}
                  />
                </span>
                <span className="whitespace-nowrap">{theme.name}</span>
              </button>
            );
          })}
        </div>
      )}

      <div className="flex items-center gap-1.5">
        <button
          type="button"
          onClick={onCycleTheme}
          title={`Switch color theme (Current: ${current.name})`}
          aria-label={`Change website color theme. Current theme: ${current.name}`}
          className="group inline-flex items-center gap-2 h-12 rounded-full bg-light-surface-card text-espresso border border-light-outline/60 px-3.5 shadow-xl hover:scale-105 active:scale-95 transition-transform cursor-pointer"
        >
          <span
            aria-hidden="true"
            className="inline-flex h-5 w-5 rounded-full overflow-hidden border border-light-outline-variant shrink-0 transition-transform duration-300 group-hover:rotate-45"
          >
            <span
              className="w-1/2 h-full"
              style={{ backgroundColor: current.swatchPrimary }}
            />
            <span
              className="w-1/2 h-full"
              style={{ backgroundColor: current.swatchAccent }}
            />
          </span>
          <span className="text-xs font-semibold whitespace-nowrap hidden sm:inline">
            {current.name}
          </span>
          <span className="text-xs font-semibold whitespace-nowrap sm:hidden">
            Theme
          </span>
        </button>

        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-label="Open color theme menu"
          aria-expanded={open}
          className="inline-flex items-center justify-center h-10 w-10 rounded-full bg-light-surface-card text-light-on-surface-variant border border-light-outline/60 shadow-lg hover:text-espresso transition-colors cursor-pointer"
        >
          <Palette className="w-4 h-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
