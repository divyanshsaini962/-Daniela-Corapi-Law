import React from 'react';
import { ActivePage } from '../types.ts';
import { ShieldCheck, Menu, X, PhoneCall } from 'lucide-react';

interface NavbarProps {
  currentPage: ActivePage;
  setCurrentPage: (page: ActivePage) => void;
  onOpenConsultation: () => void;
}

export default function Navbar({ currentPage, setCurrentPage, onOpenConsultation }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  const navItems: { label: string; page: ActivePage }[] = [
    { label: 'Home', page: 'home' },
    { label: 'Practice Areas', page: 'practice-areas' },
    { label: 'Mediation & ADR', page: 'mediation-adr' },
    { label: 'About Daniela', page: 'about' },
    { label: 'Contact', page: 'contact' },
  ];

  const handleNavClick = (page: ActivePage) => {
    setCurrentPage(page);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header id="app-header" className="sticky top-0 z-50 w-full bg-brand-navy-dark/95 border-b border-brand-gold/15 backdrop-blur-md transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between">
          
          {/* Logo Brand Side */}
          <div 
            id="nav-logo"
            className="flex items-center space-x-3 cursor-pointer group"
            onClick={() => handleNavClick('home')}
          >
            <div className="flex items-center justify-center w-10 h-10 rounded border border-brand-gold/40 group-hover:border-brand-gold bg-brand-navy-light transition-all duration-300">
              <span className="font-serif text-brand-gold text-lg font-bold">DC</span>
            </div>
            <div className="flex flex-col">
              <span className="font-serif text-xl font-semibold tracking-wide text-brand-cream group-hover:text-brand-gold transition-colors duration-300">
                Daniela Corapi Law
              </span>
              <span className="text-[9px] uppercase tracking-[0.25em] font-sans font-medium text-brand-gold">
                Professional Corporation
              </span>
            </div>
          </div>

          {/* Desktop Nav Items */}
          <nav id="desktop-nav" className="hidden md:flex items-center space-x-8">
            <ul className="flex items-center space-x-6">
              {navItems.map((item) => (
                <li key={item.page}>
                  <button
                    id={`nav-link-${item.page}`}
                    onClick={() => handleNavClick(item.page)}
                    className={`relative py-2 text-sm font-sans tracking-wide transition-colors duration-300 cursor-pointer ${
                      currentPage === item.page
                        ? 'text-brand-gold font-medium'
                        : 'text-brand-gray-light hover:text-brand-cream'
                    }`}
                  >
                    {item.label}
                    {currentPage === item.page && (
                      <span className="absolute bottom-0 left-0 right-0 h-[1px] bg-brand-gold" />
                    )}
                  </button>
                </li>
              ))}
            </ul>
          </nav>

          {/* Consultation Button */}
          <div className="hidden md:block">
            <button
              id="cta-book-consult-nav"
              onClick={onOpenConsultation}
              className="inline-flex items-center justify-center px-5 py-2.5 text-sm font-sans font-medium tracking-wide rounded bg-brand-gold text-brand-navy-dark hover:bg-brand-gold-light transition-all duration-300 shadow-md hover:shadow-brand-gold/10 transform hover:-translate-y-0.5"
            >
              Book a Consultation
            </button>
          </div>

          {/* Mobile menu toggle */}
          <div className="flex md:hidden">
            <button
              id="mobile-menu-toggle"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="text-brand-gray-light hover:text-brand-cream p-2 focus:outline-none focus:ring-1 focus:ring-brand-gold/40 rounded"
              aria-label="Toggle main menu"
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Menu Panel */}
      {mobileMenuOpen && (
        <div id="mobile-menu" className="md:hidden bg-brand-navy-dark border-b border-brand-gold/15 px-4 pt-2 pb-6 space-y-3 shadow-2xl animate-fadeIn">
          <div className="space-y-1 py-2">
            {navItems.map((item) => (
              <button
                key={item.page}
                id={`mobile-nav-link-${item.page}`}
                onClick={() => handleNavClick(item.page)}
                className={`flex w-full px-4 py-3 text-base font-sans tracking-wide rounded transition-colors duration-200 ${
                  currentPage === item.page
                    ? 'bg-brand-navy-light text-brand-gold border-l-2 border-brand-gold'
                    : 'text-brand-gray-light hover:bg-brand-navy-light/50 hover:text-brand-cream'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
          <div className="pt-4 border-t border-brand-gold/10 px-4">
            <button
              id="mobile-nav-cta"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenConsultation();
              }}
              className="flex w-full items-center justify-center px-4 py-3 rounded bg-brand-gold text-brand-navy-dark hover:bg-brand-gold-light font-medium transition-all duration-300"
            >
              <PhoneCall className="h-4 w-4 mr-2" />
              Book a Consultation
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
