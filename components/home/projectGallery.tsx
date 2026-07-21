"use client";

import { useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface ProjectGalleryProps {
  title: string;
  images?: string[];
  petLabel?: string;
}

const SIZES = "(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 90vw";

export function ProjectGallery({ title, images, petLabel }: ProjectGalleryProps) {
  const [index, setIndex] = useState(0);
  const hasImages = !!images && images.length > 0;
  const multiple = hasImages && images.length > 1;

  // свайп на тач-устройствах
  const [touchStartX, setTouchStartX] = useState<number | null>(null);

  const go = (next: number) => {
    if (!images) return;
    setIndex((next + images.length) % images.length);
  };

  const onTouchEnd = (endX: number) => {
    if (touchStartX === null) return;
    const dx = endX - touchStartX;
    if (Math.abs(dx) > 40) go(index + (dx < 0 ? 1 : -1));
    setTouchStartX(null);
  };

  return (
    <div
      className="group relative aspect-video overflow-hidden border border-line bg-[linear-gradient(135deg,#141414_0%,#1d0a0a_100%)]"
      onTouchStart={(e) => setTouchStartX(e.touches[0].clientX)}
      onTouchEnd={(e) => onTouchEnd(e.changedTouches[0].clientX)}
    >
      {hasImages ? (
        <Image
          key={images[index]}
          src={images[index]}
          alt={multiple ? `${title} - ${index + 1}` : title}
          fill
          sizes={SIZES}
          className="object-cover"
        />
      ) : (
        // обложка-монограмма, пока нет реальных скриншотов
        <span
          aria-hidden
          className="absolute inset-0 flex items-center justify-center font-mono text-6xl font-bold text-accent/15"
        >
          {title.charAt(0)}
        </span>
      )}

      {petLabel && (
        <span className="absolute left-0 top-0 z-10 bg-accent px-2 py-1 font-mono text-[10px] uppercase tracking-wide text-background">
          {petLabel}
        </span>
      )}

      {multiple && (
        <>
          <button
            type="button"
            onClick={() => go(index - 1)}
            aria-label="Previous screenshot"
            className="absolute left-2 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center border border-line bg-background/70 text-foreground opacity-0 transition-opacity hover:border-accent focus-visible:opacity-100 group-hover:opacity-100"
          >
            <ChevronLeft className="h-4 w-4" aria-hidden />
          </button>
          <button
            type="button"
            onClick={() => go(index + 1)}
            aria-label="Next screenshot"
            className="absolute right-2 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center border border-line bg-background/70 text-foreground opacity-0 transition-opacity hover:border-accent focus-visible:opacity-100 group-hover:opacity-100"
          >
            <ChevronRight className="h-4 w-4" aria-hidden />
          </button>
          <div className="absolute bottom-2 left-1/2 flex -translate-x-1/2 gap-1.5">
            {images.map((src, i) => (
              <button
                key={src}
                type="button"
                onClick={() => setIndex(i)}
                aria-label={`Screenshot ${i + 1}`}
                aria-current={i === index}
                className={`h-1.5 w-4 transition-colors ${i === index ? "bg-accent" : "bg-line hover:bg-muted"}`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
