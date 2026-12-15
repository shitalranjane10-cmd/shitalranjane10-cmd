import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { GALLERY_ITEMS } from '../data/fitologyData';
import { SmartImage } from './SmartImage';

export function GallerySection() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  useEffect(() => {
    if (activeIndex === null) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveIndex(null);
      } else if (e.key === 'ArrowRight') {
        setActiveIndex((prev) =>
          prev === null ? 0 : (prev + 1) % GALLERY_ITEMS.length
        );
      } else if (e.key === 'ArrowLeft') {
        setActiveIndex((prev) =>
          prev === null
            ? 0
            : (prev - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length
        );
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeIndex]);

  const activeItem = activeIndex !== null ? GALLERY_ITEMS[activeIndex] : null;

  return (
    <section id="gallery" className="py-20 md:py-28 bg-[#1c1b1b]">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="max-w-2xl mb-14 space-y-3">
          <span className="block text-xs font-semibold uppercase tracking-[0.18em] text-[#ff544b]">
            FITNESS GALLERY
          </span>
          <h2 className="font-display text-4xl md:text-5xl leading-[1.04] tracking-wide text-[#e5e2e1] text-balance">
            INSIDE FITOLOGY
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {GALLERY_ITEMS.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              className="group relative rounded-xl overflow-hidden bg-[#201f1f] border border-[#5e3f3c]/40 hover:border-[#ff544b] text-left transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff544b]"
            >
              <div className="h-64 w-full overflow-hidden">
                <SmartImage
                  src={item.image}
                  fallbackSrc={item.fallbackImage}
                  alt={item.imageAlt}
                  fallbackLabel={item.title}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-[#131313]/90 via-[#131313]/25 to-transparent flex items-end p-5">
                <div>
                  <span className="block font-display text-2xl tracking-wide text-[#e5e2e1]">
                    {item.title}
                  </span>
                  <span className="block text-xs text-[#c6c6c7] mt-0.5">
                    {item.subtitle}
                  </span>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Accessible Gallery Lightbox Modal */}
      {activeItem && activeIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="lightbox-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setActiveIndex(null);
          }}
          className="fixed inset-0 z-50 bg-[#0e0e0e]/92 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
        >
          <div className="relative max-w-4xl w-full bg-[#201f1f] rounded-xl overflow-hidden border border-[#5e3f3c]">
            <button
              type="button"
              aria-label="Close gallery preview"
              onClick={() => setActiveIndex(null)}
              className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-[#131313]/85 text-[#e5e2e1] flex items-center justify-center hover:text-[#ff544b] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff544b]"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="relative bg-[#131313]">
              <SmartImage
                src={activeItem.image}
                fallbackSrc={activeItem.fallbackImage}
                alt={activeItem.imageAlt}
                fallbackLabel={activeItem.title}
                className="w-full max-h-[70vh] object-cover"
              />

              <button
                type="button"
                aria-label="Previous image"
                onClick={() =>
                  setActiveIndex(
                    (activeIndex - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length
                  )
                }
                className="absolute left-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-[#131313]/80 border border-[#5e3f3c] text-[#e5e2e1] flex items-center justify-center hover:border-[#ff544b] hover:text-[#ff544b] transition-colors"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              <button
                type="button"
                aria-label="Next image"
                onClick={() =>
                  setActiveIndex((activeIndex + 1) % GALLERY_ITEMS.length)
                }
                className="absolute right-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-[#131313]/80 border border-[#5e3f3c] text-[#e5e2e1] flex items-center justify-center hover:border-[#ff544b] hover:text-[#ff544b] transition-colors"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            <div className="p-5 flex items-center justify-between gap-4">
              <div>
                <p
                  id="lightbox-title"
                  className="font-display text-2xl tracking-wide text-[#e5e2e1]"
                >
                  {activeItem.title}
                </p>
                <p className="text-xs text-[#c6c6c7] mt-0.5">{activeItem.subtitle}</p>
              </div>
              <span className="text-xs font-mono tabular-nums text-[#e8bcb7] shrink-0">
                0{activeIndex + 1} / 0{GALLERY_ITEMS.length}
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
