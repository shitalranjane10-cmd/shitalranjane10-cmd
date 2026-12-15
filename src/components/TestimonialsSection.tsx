import { useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { TESTIMONIALS } from '../data/fitologyData';

export function TestimonialsSection() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const current = TESTIMONIALS[currentIndex];

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  return (
    <section className="py-20 md:py-28 bg-[#131313]">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="space-y-3">
            <span className="block text-xs font-semibold uppercase tracking-[0.18em] text-[#ff544b]">
              MEMBER TESTIMONIALS
            </span>
            <h2 className="font-display text-4xl md:text-5xl leading-[1.04] tracking-wide text-[#e5e2e1] text-balance">
              REAL PEOPLE. REAL FITNESS JOURNEYS.
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-xs font-mono tabular-nums text-[#e8bcb7] mr-2">
              0{currentIndex + 1} / 0{TESTIMONIALS.length}
            </span>
            <button
              type="button"
              aria-label="Previous Testimonial"
              onClick={handlePrev}
              className="w-11 h-11 rounded-full bg-[#201f1f] border border-[#5e3f3c] flex items-center justify-center text-[#e5e2e1] hover:border-[#ff544b] hover:text-[#ff544b] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff544b]"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              aria-label="Next Testimonial"
              onClick={handleNext}
              className="w-11 h-11 rounded-full bg-[#201f1f] border border-[#5e3f3c] flex items-center justify-center text-[#e5e2e1] hover:border-[#ff544b] hover:text-[#ff544b] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff544b]"
            >
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="p-8 md:p-12 rounded-xl bg-[#201f1f] border border-[#5e3f3c]/40 space-y-6">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-full bg-[#ff544b] flex items-center justify-center font-display text-2xl tracking-wider text-[#e5e2e1] shrink-0">
              {current.avatar}
            </div>
            <div>
              <h3 className="text-lg font-semibold text-[#e5e2e1]">{current.name}</h3>
              <p className="text-xs font-medium text-[#ff544b] mt-0.5">
                {current.memberSince}
              </p>
            </div>
          </div>

          <blockquote className="text-base md:text-lg text-[#c6c6c7] italic leading-relaxed">
            {current.quote}
          </blockquote>

          <div className="flex items-center gap-2 pt-2">
            {TESTIMONIALS.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                aria-label={`View testimonial from ${item.name}`}
                onClick={() => setCurrentIndex(idx)}
                className={`h-1.5 rounded-full transition-all duration-200 ${
                  idx === currentIndex
                    ? 'w-8 bg-[#ff544b]'
                    : 'w-2.5 bg-[#5e3f3c] hover:bg-[#e8bcb7]'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
