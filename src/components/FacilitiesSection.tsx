import {
  Activity,
  Building2,
  Dumbbell,
  Target,
  UserCheck,
  Users,
} from 'lucide-react';
import { FACILITIES, type FacilityItem } from '../data/fitologyData';

function FacilityIcon({ icon }: { icon: FacilityItem['icon'] }) {
  const iconClass = 'w-5 h-5';
  switch (icon) {
    case 'building':
      return <Building2 className={iconClass} aria-hidden="true" />;
    case 'dumbbell':
      return <Dumbbell className={iconClass} aria-hidden="true" />;
    case 'activity':
      return <Activity className={iconClass} aria-hidden="true" />;
    case 'coach':
      return <UserCheck className={iconClass} aria-hidden="true" />;
    case 'community':
      return <Users className={iconClass} aria-hidden="true" />;
    case 'target':
      return <Target className={iconClass} aria-hidden="true" />;
  }
}

export function FacilitiesSection() {
  return (
    <section id="facilities" className="py-20 md:py-28 bg-[#1c1b1b]">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="max-w-2xl mb-14 space-y-3">
          <span className="block text-xs font-semibold uppercase tracking-[0.18em] text-[#ff544b]">
            WHY CHOOSE FITOLOGY?
          </span>
          <h2 className="font-display text-4xl md:text-5xl leading-[1.04] tracking-wide text-[#e5e2e1] text-balance">
            BUILT FOR PERFORMANCE &amp; DISCIPLINE
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {FACILITIES.map((facility) => (
            <div
              key={facility.id}
              className="p-6 rounded-xl bg-[#201f1f] border border-[#5e3f3c]/40 hover:border-[#ff544b] transition-colors duration-200 space-y-4"
            >
              <div className="w-12 h-12 rounded-lg bg-[#2a2a2a] flex items-center justify-center text-[#ff544b]">
                <FacilityIcon icon={facility.icon} />
              </div>
              <h3 className="font-display text-2xl tracking-wide text-[#e5e2e1]">
                {facility.title}
              </h3>
              <p className="text-sm leading-relaxed text-[#c6c6c7]">
                {facility.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
