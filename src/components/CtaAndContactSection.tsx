import { useEffect, useState, type FormEvent } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { GENERATED_IMAGES, WHATSAPP_URL } from '../data/fitologyData';
import { SmartImage } from './SmartImage';

interface CtaAndContactSectionProps {
  preselectedGoal: string;
  preselectedPlan: string;
  onNavigate: (sectionId: string) => void;
}

const CTA_IMAGE_URL =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuAtZr9RgB-oni9eKgY4eKX2QSeK8s9Cg_cmpqOYTlrMxJqahPhQve72EBPzYw95SXrJjxwR0edZwXcqmlt5bKnq_hCiv6o8xKCjmxkh0pQkt-0jg3AhmdPPqof7h5knmTr6ZGcVGkwmIRrDtIkCsMK5QZ7awTyKc6pryyMt_6t8B66BzHPwlnyBXYgeGJqBDw07Mo2LnkxmMIJtKW-JtC3tTY6--6-AQ8w4XVGSh5M';

const MAPS_EXTERNAL_URL =
  'https://www.google.com/maps/search/?api=1&query=Jambhulwadi+Road+Shani+Nagar+Pune+Maharashtra+411046';

export function CtaAndContactSection({
  preselectedGoal,
  preselectedPlan,
  onNavigate,
}: CtaAndContactSectionProps) {
  const [fullName, setFullName] = useState('');
  const [mobileNumber, setMobileNumber] = useState('');
  const [emailAddress, setEmailAddress] = useState('');
  const [fitnessGoal, setFitnessGoal] = useState('');
  const [message, setMessage] = useState('');
  const [feedback, setFeedback] = useState<{
    type: 'error' | 'success';
    text: string;
  } | null>(null);

  useEffect(() => {
    if (preselectedGoal) {
      setFitnessGoal(preselectedGoal);
      setMessage((prev) =>
        prev.trim()
          ? prev
          : `I would like to know more about the ${preselectedGoal} program at FITOLOGY.`
      );
      setFeedback(null);
    }
  }, [preselectedGoal]);

  useEffect(() => {
    if (preselectedPlan) {
      setMessage(
        `I am interested in the ${preselectedPlan} plan. Please share membership duration and pricing details.`
      );
      setFeedback(null);
    }
  }, [preselectedPlan]);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const trimmedName = fullName.trim();
    const trimmedMobile = mobileNumber.trim();
    const trimmedEmail = emailAddress.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName || !trimmedMobile || !trimmedEmail || !fitnessGoal || !trimmedMessage) {
      setFeedback({
        type: 'error',
        text: 'Please complete all required fields before submitting.',
      });
      return;
    }

    const digitsOnly = trimmedMobile.replace(/\D/g, '');
    if (digitsOnly.length < 10) {
      setFeedback({
        type: 'error',
        text: 'Please enter a valid 10-digit mobile number.',
      });
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setFeedback({
        type: 'error',
        text: 'Please enter a valid email address.',
      });
      return;
    }

    setFeedback({
      type: 'success',
      text: `Thank you, ${trimmedName}! Your enquiry has been received. Our FITOLOGY team will contact you shortly.`,
    });

    setFullName('');
    setMobileNumber('');
    setEmailAddress('');
    setFitnessGoal('');
    setMessage('');
  };

  return (
    <>
      {/* 10. Call-to-Action Section */}
      <section className="relative py-24 md:py-32 overflow-hidden bg-[#0e0e0e]">
        <SmartImage
          src={CTA_IMAGE_URL}
          fallbackSrc={GENERATED_IMAGES.hero}
          alt="High-impact dark-mode gym photograph with dramatic electric red lighting illuminating heavy barbells."
          className="absolute inset-0 w-full h-full object-cover opacity-35"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#131313] via-[#131313]/85 to-[#ff544b]/20" />

        <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 text-center space-y-6">
          <h2 className="font-display text-5xl sm:text-6xl md:text-[64px] leading-[1.02] tracking-wide text-[#e5e2e1] text-balance">
            STOP WAITING. <span className="text-[#ff544b]">START TRANSFORMING.</span>
          </h2>
          <p className="text-base md:text-lg text-[#c6c6c7] max-w-2xl mx-auto leading-relaxed">
            Your stronger, healthier and more confident self starts with one decision. Take the first step today.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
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
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#201f1f]/90 px-8 py-3.5 text-sm font-semibold tracking-wider text-[#e5e2e1] border border-[#5e3f3c] hover:border-[#ff544b] hover:text-[#ff544b] transition-all duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff544b]"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>CHAT ON WHATSAPP</span>
            </a>
          </div>
        </div>
      </section>

      {/* 11. Contact Section */}
      <section id="contact" className="py-20 md:py-28 bg-[#131313]">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="max-w-2xl mb-14 space-y-3">
            <span className="block text-xs font-semibold uppercase tracking-[0.18em] text-[#ff544b]">
              CONTACT US
            </span>
            <h2 className="font-display text-4xl md:text-5xl leading-[1.04] tracking-wide text-[#e5e2e1] text-balance">
              LET&apos;S START YOUR FITNESS JOURNEY.
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
            {/* Left: Contact Info & Architectural Map Card */}
            <div className="lg:col-span-5 space-y-6">
              <div className="p-6 sm:p-7 rounded-xl bg-[#201f1f] border border-[#5e3f3c]/40 space-y-5">
                <h3 className="font-display text-2xl tracking-wider text-[#e5e2e1]">
                  FITOLOGY
                </h3>

                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-[#ff544b] shrink-0 mt-0.5" aria-hidden="true" />
                    <p className="text-sm text-[#c6c6c7] leading-relaxed">
                      Jambhulwadi Road, Shani Nagar, Pune, Maharashtra 411046, India.
                    </p>
                  </div>

                  <div className="flex items-center gap-3">
                    <Phone className="w-5 h-5 text-[#ff544b] shrink-0" aria-hidden="true" />
                    <a
                      href="tel:+918876924384"
                      className="text-sm font-medium text-[#e5e2e1] hover:text-[#ff544b] transition-colors tabular-nums"
                    >
                      +91 8876924384
                    </a>
                  </div>

                  <div className="flex items-center gap-3">
                    <Mail className="w-5 h-5 text-[#ff544b] shrink-0" aria-hidden="true" />
                    <a
                      href="mailto:fitology13@gmail.com"
                      className="text-sm font-medium text-[#e5e2e1] hover:text-[#ff544b] transition-colors"
                    >
                      fitology13@gmail.com
                    </a>
                  </div>
                </div>

                <div className="flex flex-wrap gap-3 pt-2">
                  <a
                    href="tel:+918876924384"
                    className="inline-flex items-center gap-2 rounded-full bg-[#ff544b] px-5 py-2.5 text-sm font-semibold text-[#e5e2e1] hover:bg-[#ffb4ab] hover:text-[#690006] transition-colors whitespace-nowrap shrink-0"
                  >
                    <Phone className="w-4 h-4" aria-hidden="true" />
                    <span>Call Now</span>
                  </a>
                  <a
                    href="https://wa.me/918876924384"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-[#2a2a2a] px-5 py-2.5 text-sm font-semibold text-[#e5e2e1] border border-[#5e3f3c] hover:border-[#ff544b] hover:text-[#ff544b] transition-colors whitespace-nowrap shrink-0"
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    <span>WhatsApp</span>
                  </a>
                  <a
                    href="mailto:fitology13@gmail.com"
                    className="inline-flex items-center gap-2 rounded-full bg-[#2a2a2a] px-5 py-2.5 text-sm font-semibold text-[#e5e2e1] border border-[#5e3f3c] hover:border-[#ff544b] hover:text-[#ff544b] transition-colors whitespace-nowrap shrink-0"
                  >
                    <Mail className="w-4 h-4" aria-hidden="true" />
                    <span>Email</span>
                  </a>
                </div>
              </div>

              {/* Architectural Dark-Mode Map Card for Shani Nagar, Pune */}
              <div className="rounded-xl overflow-hidden bg-[#201f1f] border border-[#5e3f3c]/40">
                <div className="relative h-56 w-full bg-[#181717] overflow-hidden">
                  <svg
                    viewBox="0 0 480 240"
                    className="w-full h-full"
                    role="img"
                    aria-label="Dark-mode street map of Jambhulwadi Road, Shani Nagar, Pune 411046 marking FITOLOGY"
                  >
                    <rect width="480" height="240" fill="#171616" />
                    {/* Subtle Grid */}
                    <g stroke="#2a2828" strokeWidth="1">
                      <line x1="0" y1="40" x2="480" y2="40" />
                      <line x1="0" y1="80" x2="480" y2="80" />
                      <line x1="0" y1="120" x2="480" y2="120" />
                      <line x1="0" y1="160" x2="480" y2="160" />
                      <line x1="0" y1="200" x2="480" y2="200" />
                      <line x1="80" y1="0" x2="80" y2="240" />
                      <line x1="160" y1="0" x2="160" y2="240" />
                      <line x1="240" y1="0" x2="240" y2="240" />
                      <line x1="320" y1="0" x2="320" y2="240" />
                      <line x1="400" y1="0" x2="400" y2="240" />
                    </g>
                    {/* Major & Secondary Pune Roads */}
                    <path
                      d="M -20 185 Q 140 165 250 118 T 500 65"
                      fill="none"
                      stroke="#383434"
                      strokeWidth="12"
                      strokeLinecap="round"
                    />
                    <path
                      d="M 110 -10 L 185 250"
                      fill="none"
                      stroke="#2d2a2a"
                      strokeWidth="7"
                    />
                    <path
                      d="M 300 -10 L 260 250"
                      fill="none"
                      stroke="#2d2a2a"
                      strokeWidth="6"
                    />
                    <path
                      d="M 40 70 L 420 165"
                      fill="none"
                      stroke="#272424"
                      strokeWidth="4"
                    />
                    {/* Street labels */}
                    <text
                      x="64"
                      y="156"
                      fill="#9c8b89"
                      fontSize="10"
                      fontFamily="Plus Jakarta Sans, sans-serif"
                      transform="rotate(-14 64 156)"
                    >
                      Jambhulwadi Road
                    </text>
                    <text
                      x="308"
                      y="52"
                      fill="#7f706e"
                      fontSize="10"
                      fontFamily="Plus Jakarta Sans, sans-serif"
                    >
                      Shani Nagar · 411046
                    </text>
                    {/* FITOLOGY Location Marker */}
                    <circle cx="242" cy="118" r="24" fill="#ff544b" fillOpacity="0.18" />
                    <circle cx="242" cy="118" r="10" fill="#ff544b" />
                    <circle cx="242" cy="118" r="4" fill="#e5e2e1" />
                    <g transform="translate(260, 96)">
                      <rect
                        width="86"
                        height="26"
                        rx="6"
                        fill="#131313"
                        stroke="#ff544b"
                        strokeWidth="1"
                      />
                      <text
                        x="43"
                        y="17"
                        textAnchor="middle"
                        fill="#e5e2e1"
                        fontSize="11"
                        fontWeight="700"
                        letterSpacing="1"
                        fontFamily="Bebas Neue, sans-serif"
                      >
                        FITOLOGY PUNE
                      </text>
                    </g>
                  </svg>
                </div>

                <div className="px-5 py-3.5 border-t border-[#5e3f3c]/30 flex items-center justify-between gap-4">
                  <span className="text-xs text-[#c6c6c7]">
                    Jambhulwadi Road, Shani Nagar, Pune
                  </span>
                  <a
                    href={MAPS_EXTERNAL_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#ff544b] hover:text-[#ffb4ab] transition-colors whitespace-nowrap shrink-0"
                  >
                    <span>Open Maps</span>
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>

            {/* Right: Validated Enquiry Form */}
            <div className="lg:col-span-7">
              <form
                onSubmit={handleSubmit}
                noValidate
                className="p-6 sm:p-8 rounded-xl bg-[#201f1f] border border-[#5e3f3c]/40 space-y-6"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label
                      htmlFor="full-name"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#e8bcb7]"
                    >
                      FULL NAME
                    </label>
                    <input
                      id="full-name"
                      name="fullName"
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Enter your full name"
                      className="w-full rounded-lg bg-[#1c1b1b] border border-[#5e3f3c]/60 px-4 py-3 text-sm text-[#e5e2e1] placeholder:text-[#e8bcb7]/45 focus:outline-none focus:border-[#ff544b] focus:ring-1 focus:ring-[#ff544b]"
                    />
                  </div>

                  <div className="space-y-2">
                    <label
                      htmlFor="mobile-number"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#e8bcb7]"
                    >
                      MOBILE NUMBER
                    </label>
                    <input
                      id="mobile-number"
                      name="mobileNumber"
                      type="tel"
                      required
                      value={mobileNumber}
                      onChange={(e) => setMobileNumber(e.target.value)}
                      placeholder="+91 98765 43210"
                      className="w-full rounded-lg bg-[#1c1b1b] border border-[#5e3f3c]/60 px-4 py-3 text-sm text-[#e5e2e1] placeholder:text-[#e8bcb7]/45 focus:outline-none focus:border-[#ff544b] focus:ring-1 focus:ring-[#ff544b] tabular-nums"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label
                      htmlFor="email-address"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#e8bcb7]"
                    >
                      EMAIL ADDRESS
                    </label>
                    <input
                      id="email-address"
                      name="emailAddress"
                      type="email"
                      required
                      value={emailAddress}
                      onChange={(e) => setEmailAddress(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full rounded-lg bg-[#1c1b1b] border border-[#5e3f3c]/60 px-4 py-3 text-sm text-[#e5e2e1] placeholder:text-[#e8bcb7]/45 focus:outline-none focus:border-[#ff544b] focus:ring-1 focus:ring-[#ff544b]"
                    />
                  </div>

                  <div className="space-y-2">
                    <label
                      htmlFor="fitness-goal"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#e8bcb7]"
                    >
                      FITNESS GOAL
                    </label>
                    <select
                      id="fitness-goal"
                      name="fitnessGoal"
                      required
                      value={fitnessGoal}
                      onChange={(e) => setFitnessGoal(e.target.value)}
                      className="w-full rounded-lg bg-[#1c1b1b] border border-[#5e3f3c]/60 px-4 py-3 text-sm text-[#e5e2e1] focus:outline-none focus:border-[#ff544b] focus:ring-1 focus:ring-[#ff544b]"
                    >
                      <option value="">Select a goal</option>
                      <option value="Weight Training">Weight Training</option>
                      <option value="Strength Training">Strength Training</option>
                      <option value="Muscle Building">Muscle Building</option>
                      <option value="Weight Management">Weight Management</option>
                      <option value="Cardio Fitness">Cardio Fitness</option>
                      <option value="Personal Training">Personal Training</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-2">
                  <label
                    htmlFor="message"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#e8bcb7]"
                  >
                    MESSAGE
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell us about your fitness goals or preferred membership plan..."
                    className="w-full rounded-lg bg-[#1c1b1b] border border-[#5e3f3c]/60 px-4 py-3 text-sm text-[#e5e2e1] placeholder:text-[#e8bcb7]/45 focus:outline-none focus:border-[#ff544b] focus:ring-1 focus:ring-[#ff544b]"
                  />
                </div>

                {feedback && (
                  <div
                    role="status"
                    aria-live="polite"
                    className={`flex items-start gap-2.5 rounded-lg px-4 py-3 text-sm border ${
                      feedback.type === 'error'
                        ? 'bg-[#93000a]/25 border-[#ffb4ab]/50 text-[#ffb4ab]'
                        : 'bg-[#004e60]/25 border-[#6bd4f7]/50 text-[#6bd4f7]'
                    }`}
                  >
                    {feedback.type === 'error' ? (
                      <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                    ) : (
                      <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                    )}
                    <span>{feedback.text}</span>
                  </div>
                )}

                <button
                  type="submit"
                  className="inline-flex w-full sm:w-auto items-center justify-center rounded-full bg-[#ff544b] px-8 py-3.5 text-sm font-semibold tracking-wider text-[#e5e2e1] hover:bg-[#ffb4ab] hover:text-[#690006] transition-all duration-200 active:scale-95 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ffb4ab]"
                >
                  SEND ENQUIRY
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
