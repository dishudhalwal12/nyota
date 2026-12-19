import { useState, type ReactNode } from 'react';

interface SmartImageProps {
  /** Asset path, e.g. "/assets/hero-mobile.jpg". Renders the fallback when missing/failed. */
  src?: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  /** Illustrated SVG/CSS placeholder shown until real artwork is dropped into /public/assets */
  fallback?: ReactNode;
  eager?: boolean;
}

/**
 * Loads artwork from /assets/<filename> and gracefully swaps in a
 * styled illustrated placeholder if the file isn't there yet,
 * so the invite always looks complete and testable out of the box.
 */
export default function SmartImage({ src, alt, className = '', imgClassName = '', fallback, eager }: SmartImageProps) {
  const [failed, setFailed] = useState(false);
  const showFallback = !src || failed;

  /* NOTE: positioning (relative/absolute/inset) comes entirely from className —
     hardcoding `relative` here would fight callers' `absolute inset-0`. */
  if (showFallback) {
    return (
      <div className={`overflow-hidden ${className}`} role="img" aria-label={alt}>
        {fallback ?? <div className="h-full w-full bg-gradient-to-br from-violet-300 to-pink-300" />}
      </div>
    );
  }

  return (
    <div className={`overflow-hidden ${className}`}>
      <img
        src={src}
        alt={alt}
        loading={eager ? 'eager' : 'lazy'}
        onError={() => setFailed(true)}
        className={`h-full w-full object-cover ${imgClassName}`}
        draggable={false}
      />
      {/* hidden fallback slot keeps layout identical if the img later fails */}
      <span className="hidden">{fallback}</span>
    </div>
  );
}
