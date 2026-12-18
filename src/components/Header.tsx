import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import type { Language, LocalizedContent } from '../data/content';
import { NotaryEmblem } from './NotaryEmblem';

interface HeaderProps {
  lang: Language;
  content: LocalizedContent;
  onToggleLang: () => void;
}

export function Header({ lang, content, onToggleLang }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navItems = [
    { href: '#about', label: content.nav.about },
    { href: '#services', label: content.nav.services },
    { href: '#documents', label: content.nav.documents },
    { href: '#contact', label: content.nav.contact },
  ];

  const handleNavClick = () => setMobileOpen(false);

  return (
    <header
      className={`sticky top-0 z-40 transition-colors duration-200 border-b ${
        scrolled
          ? 'bg-[#fcfbf8]/95 backdrop-blur-md border-[#dfd9cc] shadow-[0_1px_12px_rgba(16,32,51,0.06)]'
          : 'bg-[#fcfbf8] border-[#e7e2d7]'
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 h-16 md:h-20 flex items-center justify-between gap-6">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#top"
          className="flex items-center gap-3 text-[#102033] hover:text-[#18304c] transition-colors whitespace-nowrap shrink-0"
        >
          <NotaryEmblem className="w-7 h-7 md:w-8 md:h-8 text-[#87682e] shrink-0" />
          <span className="font-display text-lg md:text-xl font-bold leading-none">
            {content.brand.shortName}
          </span>
        </a>

        {/* Zone 2: 4 clean single-line navigation links */}
        <nav
          aria-label={lang === 'ar' ? 'التنقل الرئيسي' : 'Navigation principale'}
          className="hidden lg:flex items-center gap-7 text-sm font-medium text-[#3c4755]"
        >
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="relative py-1 whitespace-nowrap shrink-0 hover:text-[#102033] transition-colors after:content-[''] after:absolute after:bottom-0 after:inset-x-0 after:h-[1px] after:bg-[#87682e] after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:duration-200"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Language Switcher + Primary Appointment CTA */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onToggleLang}
            aria-label={
              lang === 'ar' ? 'Passer en français' : 'التبديل إلى اللغة العربية'
            }
            className="h-9 px-3 text-xs font-semibold tracking-wide text-[#102033] border border-[#d6cfc0] hover:border-[#87682e] hover:text-[#6f5524] bg-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {content.nav.switchLangLabel}
          </button>

          <a
            href="#appointment"
            className="hidden sm:inline-flex items-center justify-center h-9 px-5 text-xs md:text-sm font-medium text-[#fcfbf8] bg-[#102033] hover:bg-[#18304c] transition-colors whitespace-nowrap shrink-0"
          >
            {content.nav.bookCta}
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav"
            aria-label={mobileOpen ? content.nav.menuClose : content.nav.menuOpen}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 text-[#102033] border border-[#dfd9cc] hover:bg-[#f2eee5] transition-colors shrink-0 cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <nav
          id="mobile-nav"
          aria-label={lang === 'ar' ? 'قائمة الهاتف' : 'Menu mobile'}
          className="lg:hidden border-t border-[#dfd9cc] bg-[#fcfbf8] px-5 py-4 space-y-1"
        >
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={handleNavClick}
              className="block py-3 text-sm font-medium text-[#18212b] border-b border-[#ece7dc] last:border-b-0 hover:text-[#6f5524] transition-colors"
            >
              {item.label}
            </a>
          ))}
          <a
            href="#appointment"
            onClick={handleNavClick}
            className="mt-3 block w-full text-center py-3 text-sm font-medium text-[#fcfbf8] bg-[#102033] hover:bg-[#18304c] transition-colors"
          >
            {content.nav.bookCta}
          </a>
        </nav>
      )}
    </header>
  );
}
