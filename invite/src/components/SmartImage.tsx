import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { cn } from "../lib/cn";

interface SmartImageProps {
  /** Path under /assets — a missing file simply reveals the illustration. */
  src?: string;
  alt: string;
  /** Hand-drawn artwork shown underneath the photograph. */
  fallback: ReactNode;
  className?: string;
  imageClassName?: string;
  /** Extra class on the fallback layer. */
  fallbackClassName?: string;
  /** Skip lazy loading (hero art). */
  eager?: boolean;
  sizes?: string;
  draggable?: boolean;
}

/**
 * Renders real artwork when present and a finished illustration when not.
 * The fallback is always mounted beneath the photo so there is never a hole,
 * a broken-image icon, or a layout shift.
 */
export function SmartImage({
  src,
  alt,
  fallback,
  className,
  imageClassName,
  fallbackClassName,
  eager = false,
  sizes,
  draggable = false,
}: SmartImageProps) {
  const [status, setStatus] = useState<"loading" | "loaded" | "failed">(
    src ? "loading" : "failed",
  );
  const imgRef = useRef<HTMLImageElement>(null);
  const fallbackId = useId();

  useEffect(() => {
    setStatus(src ? "loading" : "failed");
  }, [src]);

  useEffect(() => {
    const img = imgRef.current;
    if (!img || !src) return;
    if (img.complete && img.naturalWidth > 0) setStatus("loaded");
  }, [src]);

  return (
    <div className={cn("relative isolate overflow-hidden", className)}>
      <div
        aria-hidden={status === "loaded" ? true : undefined}
        className={cn(
          "pointer-events-none absolute inset-0 h-full w-full",
          fallbackClassName,
        )}
        data-fallback={fallbackId}
      >
        {fallback}
      </div>

      {src && status !== "failed" ? (
        <img
          ref={imgRef}
          src={src}
          alt={alt}
          sizes={sizes}
          loading={eager ? "eager" : "lazy"}
          decoding={eager ? "sync" : "async"}
          fetchPriority={eager ? "high" : "auto"}
          draggable={draggable}
          onLoad={() => setStatus("loaded")}
          onError={() => setStatus("failed")}
          className={cn(
            "relative z-10 h-full w-full object-cover transition-opacity duration-700 ease-out",
            status === "loaded" ? "opacity-100" : "opacity-0",
            imageClassName,
          )}
        />
      ) : null}
    </div>
  );
}

export default SmartImage;
