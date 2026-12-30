import { useEffect } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import type { GalleryItem } from "../data/cafeData";
import { SafeImage } from "./SafeImage";

interface LightboxProps {
  items: GalleryItem[];
  activeIndex: number | null;
  onClose: () => void;
  onChangeIndex: (index: number) => void;
}

export function Lightbox({
  items,
  activeIndex,
  onClose,
  onChangeIndex,
}: LightboxProps) {
  useEffect(() => {
    if (activeIndex === null) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      } else if (event.key === "ArrowRight") {
        onChangeIndex((activeIndex + 1) % items.length);
      } else if (event.key === "ArrowLeft") {
        onChangeIndex((activeIndex - 1 + items.length) % items.length);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeIndex, items.length, onClose, onChangeIndex]);

  if (activeIndex === null) return null;
  const item = items[activeIndex];
  if (!item) return null;

  const showPrev = () => onChangeIndex((activeIndex - 1 + items.length) % items.length);
  const showNext = () => onChangeIndex((activeIndex + 1) % items.length);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={item.alt}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="animate-panel-enter relative w-full max-w-3xl rounded-2xl bg-[#241B17] border border-white/15 overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-4 py-3 border-b border-white/10">
          <div className="flex items-center gap-2 text-xs text-white/80 tabular-nums">
            <span className="font-medium text-[#E4B865]">{item.category}</span>
            <span aria-hidden="true">·</span>
            <span>
              {activeIndex + 1} / {items.length}
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close gallery view"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full text-white hover:bg-white/10 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="relative flex items-center justify-center bg-black/40 aspect-[4/3] sm:aspect-[16/10]">
          <SafeImage
            src={item.src}
            alt={item.alt}
            loading="eager"
            className="h-full w-full object-contain"
          />

          <button
            type="button"
            onClick={showPrev}
            aria-label="Previous photo"
            className="absolute left-3 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center rounded-full bg-black/70 text-white border border-white/25 hover:bg-black/90 transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={showNext}
            aria-label="Next photo"
            className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center rounded-full bg-black/70 text-white border border-white/25 hover:bg-black/90 transition-colors cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="px-5 py-4 bg-[#241B17] text-[#F5EDE2]">
          <p className="text-sm sm:text-base text-[#F5EDE2]/95 leading-relaxed">
            {item.caption}
          </p>
        </div>
      </div>
    </div>
  );
}
