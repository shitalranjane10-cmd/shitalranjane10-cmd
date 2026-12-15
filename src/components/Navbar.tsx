import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

interface NavbarProps {
  onNavigate: (sectionId: string) => void;
}

const DESKTOP_LINKS = [
  { id: 'about', label: 'About Us' },
  { id: 'facilities', label: 'Facilities' },
  { id: 'programs', label: 'Programs' },
  { id: 'membership', label: 'Membership' },
  { id: 'gallery', label: 'Gallery' },
];

const MOBILE_LINKS = [
  { id: 'home', label: 'Home' },
  ...DESKTOP_LINKS,
  { id: 'contact', label: 'Contact' },
];

export function Navbar({ onNavigate }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const sectionIds = ['home', 'about', 'facilities', 'programs', 'membership', 'gallery', 'contact'];
    const handleScroll = () => {
      const scrollY = window.scrollY + 140;
      let current = 'home';
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollY) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (id: string) => {
    setMobileOpen(false);
    onNavigate(id);
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-[#1c1b1b]/95 backdrop-blur-md border-b border-[#5e3f3c]/30">
      <nav
        aria-label="Primary Navigation"
        className="flex items-center justify-between gap-8 w-full max-w-7xl mx-auto px-6 md:px-12 py-3.5"
      >
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('home');
          }}
          className="font-display text-3xl tracking-wider text-[#e5e2e1] hover:text-[#ff544b] transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff544b] rounded"
        >
          FITOLOGY
        </a>

        {/* Zone 2: 5 Clean Single-Line Text Navigation Links */}
        <div className="hidden lg:flex items-center gap-7">
          {DESKTOP_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(link.id);
                }}
                className={`text-sm font-semibold tracking-wide whitespace-nowrap shrink-0 pb-1 border-b-2 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff544b] rounded-sm ${
                  isActive
                    ? 'text-[#ff544b] border-[#ff544b]'
                    : 'text-[#e8bcb7] border-transparent hover:text-[#e5e2e1] hover:border-[#5e3f3c]'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </div>

        {/* Zone 3: Single Primary Action + Mobile Menu Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('contact');
            }}
            className="hidden sm:inline-flex items-center justify-center rounded-full bg-[#ff544b] px-6 py-2.5 text-sm font-semibold tracking-wider text-[#e5e2e1] hover:bg-[#ffb4ab] hover:text-[#690006] transition-colors duration-200 active:scale-95 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ffb4ab]"
          >
            JOIN FITOLOGY
          </a>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden min-h-[44px] min-w-[44px] flex items-center justify-center rounded-lg bg-[#201f1f] border border-[#5e3f3c]/40 text-[#e5e2e1] hover:text-[#ff544b] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff544b]"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#1c1b1b] border-t border-[#5e3f3c]/30 px-6 pb-6 pt-3 space-y-2">
          {MOBILE_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(link.id);
                }}
                className={`block py-2.5 px-2 text-sm font-semibold tracking-wide rounded-lg transition-colors duration-150 ${
                  isActive
                    ? 'text-[#ff544b] bg-[#201f1f]'
                    : 'text-[#e8bcb7] hover:text-[#e5e2e1] hover:bg-[#201f1f]/60'
                }`}
              >
                {link.label}
              </a>
            );
          })}
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('contact');
            }}
            className="mt-3 inline-flex w-full items-center justify-center rounded-full bg-[#ff544b] px-6 py-3 text-sm font-semibold tracking-wider text-[#e5e2e1] hover:bg-[#ffb4ab] hover:text-[#690006] transition-colors duration-200"
          >
            JOIN FITOLOGY
          </a>
        </div>
      )}
    </header>
  );
}
