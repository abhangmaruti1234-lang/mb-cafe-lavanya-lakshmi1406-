import { useEffect, useState } from "react";
import { Coffee } from "lucide-react";

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
  fallbackClassName?: string;
  loading?: "eager" | "lazy";
}

export function SafeImage({
  src,
  alt,
  className = "",
  fallbackLabel,
  fallbackClassName = "",
  loading = "lazy",
}: SafeImageProps) {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [src]);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-walnut-brown/90 via-espresso to-walnut-brown text-warm-cream p-4 text-center ${fallbackClassName || className}`}
      >
        <Coffee className="w-7 h-7 text-golden-amber shrink-0" aria-hidden="true" />
        <span className="text-xs font-medium tracking-wide text-warm-cream/90 max-w-[180px] leading-snug">
          {fallbackLabel || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
