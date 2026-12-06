import {Menu, X} from 'lucide-react';
import {useState} from 'react';

interface NavbarProps {
  isDarkSurface: boolean;
  onNavigate: (sectionId: string) => void;
}

const NAV_LINKS = [
  {id: 'overview', label: 'Overview'},
  {id: 'programs', label: 'Programs'},
  {id: 'ecosystem', label: 'Ecosystem'},
  {id: 'gallery', label: 'Gallery'},
  {id: 'centres', label: 'Centres'},
];

export function Navbar({isDarkSurface, onNavigate}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNavClick = (id: string) => {
    setMobileOpen(false);
    onNavigate(id);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-colors duration-200 ${
        isDarkSurface
          ? 'bg-[#7F1D1D]/95 border-b border-white/15 text-white'
          : 'bg-white/90 border-b border-[#B91C1C]/15 text-[#18181B]'
      }`}
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 lg:px-11 h-16 flex items-center justify-between gap-8">
        <a
          href="#overview"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('overview');
          }}
          className={`font-mono-hud text-sm sm:text-base font-semibold tracking-tight whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#DC2626] ${
            isDarkSurface ? 'text-white' : 'text-[#991B1B]'
          }`}
        >
          Pioneer Education
        </a>

        <nav
          aria-label="Primary"
          className="hidden md:flex items-center gap-7 text-sm font-medium"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              onClick={(e) => {
                e.preventDefault();
                handleNavClick(link.id);
              }}
              className={`whitespace-nowrap shrink-0 py-1 border-b border-transparent transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#DC2626] ${
                isDarkSurface
                  ? 'text-[#FEE2E2] hover:text-white hover:border-white'
                  : 'text-[#27272A] hover:text-[#B91C1C] hover:border-[#B91C1C]'
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleNavClick('counselling-form')}
            className={`hidden sm:inline-flex items-center justify-center px-4 py-2 text-xs font-mono-hud font-semibold rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DC2626] ${
              isDarkSurface
                ? 'bg-white text-[#991B1B] hover:bg-[#FEF2F2]'
                : 'bg-[#B91C1C] text-white hover:bg-[#991B1B]'
            }`}
          >
            Book Counselling
          </button>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-md border border-current/20 cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div
          className={`md:hidden border-t px-5 py-4 space-y-2 ${
            isDarkSurface
              ? 'bg-[#7F1D1D] border-white/15 text-white'
              : 'bg-white border-[#B91C1C]/15 text-[#18181B]'
          }`}
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              onClick={(e) => {
                e.preventDefault();
                handleNavClick(link.id);
              }}
              className="block py-2.5 text-sm font-medium"
            >
              {link.label}
            </a>
          ))}
          <button
            type="button"
            onClick={() => handleNavClick('counselling-form')}
            className={`w-full mt-2 px-4 py-3 text-xs font-mono-hud font-semibold rounded-md cursor-pointer ${
              isDarkSurface ? 'bg-white text-[#991B1B]' : 'bg-[#B91C1C] text-white'
            }`}
          >
            Book Counselling
          </button>
        </div>
      )}
    </header>
  );
}
