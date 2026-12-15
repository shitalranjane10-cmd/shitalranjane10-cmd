import { ChevronDown } from 'lucide-react';
import { GENERATED_IMAGES } from '../data/fitologyData';
import { SmartImage } from './SmartImage';

interface HeroSectionProps {
  onNavigate: (sectionId: string) => void;
}

export function HeroSection({ onNavigate }: HeroSectionProps) {
  return (
    <section
      id="home"
      className="relative min-h-[calc(100vh-65px)] flex items-center justify-center overflow-hidden bg-[#0e0e0e]"
    >
      <SmartImage
        src={GENERATED_IMAGES.hero}
        alt="Dramatic wide-angle cinematic photograph of FITOLOGY luxury dark-mode fitness studio in Pune with Olympic barbells, squat racks, and moody crimson rim lighting."
        fallbackLabel="FITOLOGY PUNE"
        className="absolute inset-0 w-full h-full object-cover opacity-50"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#131313] via-[#131313]/65 to-[#0e0e0e]/80" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#131313]/90 via-[#131313]/35 to-[#ff544b]/10" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 py-20 md:py-28 w-full">
        <div className="max-w-3xl space-y-6">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#e8bcb7] animate-fade-up">
            Pune&apos;s Premier Fitness Destination
          </p>

          <h1 className="font-display text-5xl sm:text-6xl md:text-[68px] leading-[1.02] tracking-wide text-[#e5e2e1] text-balance animate-fade-up-delay-1">
            BUILD YOUR BODY.
            <br />
            <span className="text-[#ff544b]">TRANSFORM YOUR LIFE.</span>
          </h1>

          <p className="text-base md:text-lg text-[#c6c6c7] leading-relaxed max-w-2xl animate-fade-up-delay-2">
            Your fitness journey starts here. Train harder, get stronger and become the best version of yourself with FITOLOGY.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-2 animate-fade-up-delay-3">
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('contact');
              }}
              className="inline-flex items-center justify-center rounded-full bg-[#ff544b] px-8 py-3.5 text-sm font-semibold tracking-wider text-[#e5e2e1] hover:bg-[#ffb4ab] hover:text-[#690006] transition-all duration-200 active:scale-95 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ffb4ab]"
            >
              JOIN FITOLOGY
            </a>
            <a
              href="#facilities"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('facilities');
              }}
              className="inline-flex items-center justify-center rounded-full bg-[#201f1f]/90 px-8 py-3.5 text-sm font-semibold tracking-wider text-[#e5e2e1] border border-[#5e3f3c] hover:border-[#ff544b] hover:text-[#ff544b] transition-all duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff544b]"
            >
              EXPLORE OUR GYM
            </a>
          </div>

          <p className="pt-4 font-display text-xl sm:text-2xl tracking-[0.12em] text-[#e8bcb7] animate-fade-up-delay-3">
            YOUR FITNESS. YOUR STRENGTH. YOUR FITOLOGY.
          </p>
        </div>
      </div>

      <a
        href="#about"
        aria-label="Scroll to About Fitology"
        onClick={(e) => {
          e.preventDefault();
          onNavigate('about');
        }}
        className="absolute bottom-7 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-1 text-[#e8bcb7] hover:text-[#ff544b] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff544b] rounded p-1"
      >
        <span className="text-[11px] font-semibold tracking-[0.2em] uppercase">Scroll</span>
        <ChevronDown className="w-5 h-5" aria-hidden="true" />
      </a>
    </section>
  );
}
