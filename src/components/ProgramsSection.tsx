import { useEffect, useState } from 'react';
import { ArrowRight, Check, X } from 'lucide-react';
import { PROGRAMS, type ProgramItem } from '../data/fitologyData';
import { SmartImage } from './SmartImage';

interface ProgramsSectionProps {
  onEnquireProgram: (programTitle: string) => void;
}

export function ProgramsSection({ onEnquireProgram }: ProgramsSectionProps) {
  const [selectedProgram, setSelectedProgram] = useState<ProgramItem | null>(null);

  useEffect(() => {
    if (!selectedProgram) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedProgram(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedProgram]);

  return (
    <section id="programs" className="py-20 md:py-28 bg-[#131313]">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="max-w-2xl mb-14 space-y-3">
          <span className="block text-xs font-semibold uppercase tracking-[0.18em] text-[#ff544b]">
            FITNESS PROGRAMS
          </span>
          <h2 className="font-display text-4xl md:text-5xl leading-[1.04] tracking-wide text-[#e5e2e1] text-balance">
            TRAIN WITH PURPOSE
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {PROGRAMS.map((program) => (
            <article
              key={program.id}
              className="rounded-xl overflow-hidden bg-[#201f1f] border border-[#5e3f3c]/40 hover:border-[#ff544b]/70 transition-colors duration-200 flex flex-col"
            >
              <div className="relative h-52 w-full overflow-hidden bg-[#1c1b1b]">
                <SmartImage
                  src={program.image}
                  fallbackSrc={program.fallbackImage}
                  alt={program.imageAlt}
                  fallbackLabel={program.title}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between space-y-5">
                <div className="space-y-2">
                  <h3 className="font-display text-2xl tracking-wide text-[#e5e2e1]">
                    {program.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#c6c6c7]">
                    {program.description}
                  </p>
                </div>

                <div className="flex items-center justify-between gap-4 pt-1">
                  <button
                    type="button"
                    onClick={() => setSelectedProgram(program)}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#ff544b] hover:text-[#ffb4ab] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff544b] rounded py-1 whitespace-nowrap shrink-0"
                  >
                    <span>Learn More</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Program Details Modal */}
      {selectedProgram && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="program-modal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setSelectedProgram(null);
          }}
          className="fixed inset-0 z-50 bg-[#0e0e0e]/90 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
        >
          <div className="relative w-full max-w-2xl rounded-xl overflow-hidden bg-[#201f1f] border border-[#5e3f3c]">
            <button
              type="button"
              aria-label="Close program details"
              onClick={() => setSelectedProgram(null)}
              className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-[#131313]/85 text-[#e5e2e1] flex items-center justify-center hover:text-[#ff544b] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff544b]"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="h-56 sm:h-64 w-full bg-[#1c1b1b]">
              <SmartImage
                src={selectedProgram.image}
                fallbackSrc={selectedProgram.fallbackImage}
                alt={selectedProgram.imageAlt}
                fallbackLabel={selectedProgram.title}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="p-6 sm:p-8 space-y-6">
              <div className="space-y-2">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#ff544b]">
                  FITOLOGY PROGRAM · {selectedProgram.cadence}
                </p>
                <h3
                  id="program-modal-title"
                  className="font-display text-3xl sm:text-4xl tracking-wide text-[#e5e2e1]"
                >
                  {selectedProgram.title}
                </h3>
                <p className="text-sm sm:text-base text-[#c6c6c7] leading-relaxed">
                  {selectedProgram.description}
                </p>
              </div>

              <div className="space-y-2.5 pt-2 border-t border-[#5e3f3c]/30">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#e8bcb7]">
                  Key Training Focus
                </p>
                <ul className="space-y-2">
                  {selectedProgram.focusAreas.map((focus) => (
                    <li key={focus} className="flex items-start gap-2.5 text-sm text-[#e5e2e1]">
                      <Check className="w-4 h-4 text-[#ff544b] mt-0.5 shrink-0" aria-hidden="true" />
                      <span>{focus}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <p className="text-xs text-[#c6c6c7]">
                <strong className="text-[#e5e2e1]">Ideal for:</strong> {selectedProgram.idealFor}
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => {
                    const title = selectedProgram.title;
                    setSelectedProgram(null);
                    onEnquireProgram(title);
                  }}
                  className="inline-flex items-center justify-center rounded-full bg-[#ff544b] px-7 py-3 text-sm font-semibold tracking-wider text-[#e5e2e1] hover:bg-[#ffb4ab] hover:text-[#690006] transition-colors duration-200 whitespace-nowrap shrink-0"
                >
                  ENQUIRE ABOUT {selectedProgram.title.toUpperCase()}
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedProgram(null)}
                  className="inline-flex items-center justify-center rounded-full bg-[#2a2a2a] px-6 py-3 text-sm font-semibold text-[#e5e2e1] border border-[#5e3f3c] hover:border-[#ff544b] transition-colors duration-200 whitespace-nowrap shrink-0"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
