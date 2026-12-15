import { ArrowRight } from 'lucide-react';
import { GENERATED_IMAGES } from '../data/fitologyData';
import { SmartImage } from './SmartImage';

interface AboutSectionProps {
  onNavigate: (sectionId: string) => void;
}

export function AboutSection({ onNavigate }: AboutSectionProps) {
  return (
    <section id="about" className="py-20 md:py-28 bg-[#131313]">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-center space-y-6">
            <div className="space-y-3">
              <span className="block text-xs font-semibold uppercase tracking-[0.18em] text-[#ff544b]">
                ABOUT FITOLOGY
              </span>
              <h2 className="font-display text-4xl md:text-5xl leading-[1.04] tracking-wide text-[#e5e2e1] text-balance">
                MORE THAN A GYM. IT&apos;S A LIFESTYLE.
              </h2>
            </div>

            <p className="text-base md:text-lg text-[#c6c6c7] leading-relaxed">
              Welcome to FITOLOGY, your destination for fitness, strength and personal transformation in Pune. We believe fitness is not just about building muscles; it is about building confidence, discipline and a healthier lifestyle. Whether you are starting your fitness journey or looking to take your training to the next level, FITOLOGY aims to provide an energetic and motivating environment to help you work towards your goals.
            </p>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-medium text-[#e8bcb7] pt-1">
              <span>Shani Nagar, Pune</span>
              <span aria-hidden="true">·</span>
              <span>Strength &amp; Conditioning</span>
              <span aria-hidden="true">·</span>
              <span>Guided Coaching</span>
            </div>

            <div className="pt-2">
              <a
                href="#programs"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('programs');
                }}
                className="inline-flex items-center gap-2 rounded-full bg-[#ff544b] px-7 py-3 text-sm font-semibold tracking-wider text-[#e5e2e1] hover:bg-[#ffb4ab] hover:text-[#690006] transition-all duration-200 active:scale-95 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ffb4ab]"
              >
                <span>DISCOVER FITOLOGY</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative h-full min-h-[340px] lg:min-h-[430px] rounded-xl overflow-hidden bg-[#201f1f] border border-[#5e3f3c]/40">
              <SmartImage
                src={GENERATED_IMAGES.about}
                alt="Editorial photograph of a disciplined athlete training inside FITOLOGY dark-themed gym with matte black dumbbells and dramatic overhead spotlighting."
                fallbackLabel="ABOUT FITOLOGY"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
