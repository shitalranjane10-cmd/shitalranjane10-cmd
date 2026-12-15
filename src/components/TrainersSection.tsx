import { TRAINERS } from '../data/fitologyData';
import { SmartImage } from './SmartImage';

export function TrainersSection() {
  return (
    <section className="py-20 md:py-28 bg-[#131313]">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="max-w-2xl mb-14 space-y-3">
          <span className="block text-xs font-semibold uppercase tracking-[0.18em] text-[#ff544b]">
            MEET OUR TRAINERS
          </span>
          <h2 className="font-display text-4xl md:text-5xl leading-[1.04] tracking-wide text-[#e5e2e1] text-balance">
            GUIDED BY EXPERIENCE
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TRAINERS.map((trainer) => (
            <article
              key={trainer.id}
              className="rounded-xl overflow-hidden bg-[#201f1f] border border-[#5e3f3c]/40 flex flex-col"
            >
              <div className="relative h-80 w-full bg-[#1c1b1b] overflow-hidden">
                <SmartImage
                  src={trainer.image}
                  fallbackSrc={trainer.fallbackImage}
                  alt={trainer.imageAlt}
                  fallbackLabel={trainer.name}
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <div className="p-6 space-y-2">
                <h3 className="font-display text-2xl tracking-wide text-[#e5e2e1]">
                  {trainer.name} — {trainer.role}
                </h3>
                <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#ff544b]">
                  Specialisation: {trainer.specialisation}
                </p>
                <p className="text-sm leading-relaxed text-[#c6c6c7] pt-1">
                  {trainer.bio}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
