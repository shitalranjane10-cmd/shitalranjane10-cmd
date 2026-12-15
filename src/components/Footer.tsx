import { MessageCircle } from 'lucide-react';
import { NAV_ITEMS, WHATSAPP_URL } from '../data/fitologyData';

interface FooterProps {
  onNavigate: (sectionId: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <>
      <footer className="bg-[#0e0e0e] w-full border-t border-[#5e3f3c]/25">
        <div className="w-full max-w-7xl mx-auto px-6 md:px-12 py-12 flex flex-col gap-10">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
            <div className="md:col-span-4 space-y-4">
              <span className="font-display text-3xl tracking-wider text-[#e5e2e1] block">
                FITOLOGY
              </span>
              <p className="text-sm text-[#e8bcb7] leading-relaxed">
                A modern fitness centre in Pune dedicated to strength, conditioning, and personal transformation.
              </p>
              <div className="flex items-center gap-4 pt-1">
                <a
                  href="#contact"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('contact');
                  }}
                  aria-label="Instagram"
                  className="text-xs font-semibold uppercase tracking-wider text-[#e8bcb7] hover:text-[#ff544b] transition-colors"
                >
                  Instagram
                </a>
                <span className="text-[#5e3f3c]" aria-hidden="true">
                  ·
                </span>
                <a
                  href="#contact"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('contact');
                  }}
                  aria-label="Facebook"
                  className="text-xs font-semibold uppercase tracking-wider text-[#e8bcb7] hover:text-[#ff544b] transition-colors"
                >
                  Facebook
                </a>
              </div>
            </div>

            <div className="md:col-span-4 space-y-3">
              <h4 className="font-display text-2xl tracking-wide text-[#e5e2e1]">
                NAVIGATION
              </h4>
              <div className="flex flex-wrap gap-x-6 gap-y-2">
                {NAV_ITEMS.map((item) => (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(item.id);
                    }}
                    className={`text-sm transition-colors whitespace-nowrap ${
                      item.id === 'home'
                        ? 'text-[#ff544b] font-semibold'
                        : 'text-[#e8bcb7] hover:text-[#ff544b]'
                    }`}
                  >
                    {item.label}
                  </a>
                ))}
              </div>
            </div>

            <div className="md:col-span-4 space-y-2">
              <h4 className="font-display text-2xl tracking-wide text-[#e5e2e1]">
                VISIT US
              </h4>
              <p className="text-sm text-[#e8bcb7] leading-relaxed">
                Jambhulwadi Road, Shani Nagar, Pune, Maharashtra 411046, India.
              </p>
              <p className="text-sm text-[#e8bcb7] tabular-nums">+91 8876924384</p>
              <p className="text-sm text-[#e8bcb7]">fitology13@gmail.com</p>
            </div>
          </div>

          <div className="pt-6 border-t border-[#5e3f3c]/30 flex flex-col sm:flex-row justify-between items-center gap-4">
            <p className="text-xs font-medium tracking-wide text-[#e8bcb7]">
              © 2026 FITOLOGY. All Rights Reserved.
            </p>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Quick-Chat Button */}
      <a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="fixed bottom-5 right-5 z-40 w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-[#ff544b] text-[#e5e2e1] flex items-center justify-center shadow-lg hover:bg-[#ffb4ab] hover:text-[#690006] transition-all duration-200 hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ffb4ab]"
      >
        <MessageCircle className="w-6 h-6" aria-hidden="true" />
      </a>
    </>
  );
}
