import { CheckCircle2, Clock, PlusCircle } from 'lucide-react';
import { MEMBERSHIP_PLANS } from '../data/fitologyData';

interface MembershipSectionProps {
  onEnquirePlan: (planName: string) => void;
}

export function MembershipSection({ onEnquirePlan }: MembershipSectionProps) {
  return (
    <section id="membership" className="py-20 md:py-28 bg-[#1c1b1b]">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="max-w-2xl mb-14 space-y-3">
          <span className="block text-xs font-semibold uppercase tracking-[0.18em] text-[#ff544b]">
            MEMBERSHIP PLANS
          </span>
          <h2 className="font-display text-4xl md:text-5xl leading-[1.04] tracking-wide text-[#e5e2e1] text-balance">
            CHOOSE YOUR COMMITMENT
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
          {MEMBERSHIP_PLANS.map((plan) => {
            const isRecommended = Boolean(plan.recommended);

            return (
              <div
                key={plan.id}
                className={`relative p-8 rounded-xl bg-[#201f1f] flex flex-col justify-between space-y-8 ${
                  isRecommended
                    ? 'border-2 border-[#ff544b]'
                    : 'border border-[#5e3f3c]/40'
                }`}
              >
                <div className="space-y-6">
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span
                        className={`text-xs font-semibold uppercase tracking-[0.15em] ${
                          isRecommended ? 'text-[#ff544b]' : 'text-[#e8bcb7]'
                        }`}
                      >
                        {plan.planCode}
                      </span>
                      {isRecommended && (
                        <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#ff544b]">
                          Recommended
                        </span>
                      )}
                    </div>
                    <h3 className="font-display text-3xl tracking-wide text-[#e5e2e1] mt-1">
                      {plan.name}
                    </h3>
                  </div>

                  <div className="pt-4 border-t border-[#5e3f3c]/30 space-y-3.5">
                    {plan.features.map((feat) => (
                      <div key={feat.label} className="flex items-start gap-3">
                        {feat.icon === 'check' && (
                          <CheckCircle2
                            className="w-5 h-5 text-[#ff544b] shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                        )}
                        {feat.icon === 'schedule' && (
                          <Clock
                            className="w-5 h-5 text-[#e8bcb7] shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                        )}
                        {feat.icon === 'add' && (
                          <PlusCircle
                            className="w-5 h-5 text-[#e8bcb7] shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                        )}
                        <span
                          className={`text-sm leading-relaxed ${
                            feat.muted ? 'text-[#c6c6c7]' : 'text-[#e5e2e1]'
                          }`}
                        >
                          {feat.label}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="space-y-4 pt-4 border-t border-[#5e3f3c]/30">
                  <p className="text-base font-semibold text-[#e5e2e1]">
                    Price: <span className="text-[#ff544b]">{plan.priceLabel}</span>
                  </p>
                  <button
                    type="button"
                    onClick={() => onEnquirePlan(plan.name)}
                    className={`inline-flex w-full items-center justify-center rounded-full px-6 py-3 text-sm font-semibold tracking-wider transition-all duration-200 active:scale-95 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff544b] ${
                      isRecommended
                        ? 'bg-[#ff544b] text-[#e5e2e1] hover:bg-[#ffb4ab] hover:text-[#690006]'
                        : 'bg-[#2a2a2a] text-[#e5e2e1] border border-[#5e3f3c] hover:border-[#ff544b] hover:text-[#ff544b]'
                    }`}
                  >
                    ENQUIRE NOW
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
