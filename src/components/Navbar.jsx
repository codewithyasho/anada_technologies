import { useEffect, useRef, useState } from 'react';
import { ChevronDown, Menu, X, ArrowRight, ShieldCheck, Layers } from 'lucide-react';
import { COMPANY_INFO, FINTECH_RAILS, VERIFICATION_APIS } from '../data/anadaData';

const NAV_ITEMS = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'about', label: 'About Us', href: '#about' },
  { id: 'fintech-rails', label: 'Fintech Rails', href: '#fintech-rails', dropdown: 'rails' },
  { id: 'verification-apis', label: 'Verification APIs', href: '#verification-apis', dropdown: 'apis' },
  { id: 'products', label: 'Products', href: '#products' },
  { id: 'testimonials', label: 'Partners', href: '#testimonials' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

export default function Navbar({ onSelectRail, onSelectApi, onOpenContact }) {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [openDropdown, setOpenDropdown] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileAccordion, setMobileAccordion] = useState(null);
  const navRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = ['home', 'about', 'why-anada', 'fintech-rails', 'verification-apis', 'ecosystem', 'products', 'testimonials', 'contact'];
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.id;
            if (id === 'why-anada') setActiveSection('about');
            else if (id === 'ecosystem') setActiveSection('testimonials');
            else setActiveSection(id);
          }
        });
      },
      { rootMargin: '-35% 0px -55% 0px' }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const handleOutsideClick = (e) => {
      if (navRef.current && !navRef.current.contains(e.target)) {
        setOpenDropdown(null);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  const handleLinkClick = (href) => {
    setOpenDropdown(null);
    setMobileOpen(false);
    if (href === '#contact') {
      onOpenContact('sales');
      return;
    }
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      ref={navRef}
      className={`sticky top-0 z-40 w-full bg-white/95 backdrop-blur-md transition-shadow duration-300 ${
        scrolled ? 'shadow-[0_4px_24px_rgba(16,27,53,0.08)] border-b border-slate-200/70' : 'border-b border-slate-100'
      }`}
    >
      <div className="mx-auto flex h-[70px] max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Left: Company Logo */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('#home');
          }}
          className="flex items-center gap-2.5 shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00B8B0] rounded-lg"
          aria-label="Anada Technologies Private Limited Home"
        >
          <img
            src={COMPANY_INFO.logoLight}
            alt="Anada Technologies Private Limited"
            className="h-10 sm:h-11 w-auto object-contain"
          />
        </a>

        {/* Center: Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-1" aria-label="Main Navigation">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            const hasDropdown = Boolean(item.dropdown);
            const isOpen = openDropdown === item.dropdown;

            return (
              <div
                key={item.id}
                className="relative"
                onMouseEnter={() => hasDropdown && setOpenDropdown(item.dropdown)}
                onMouseLeave={() => hasDropdown && setOpenDropdown(null)}
              >
                <button
                  type="button"
                  onClick={() => {
                    if (hasDropdown) {
                      setOpenDropdown(isOpen ? null : item.dropdown);
                    } else {
                      handleLinkClick(item.href);
                    }
                  }}
                  aria-expanded={hasDropdown ? isOpen : undefined}
                  className={`group relative flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-medium transition-colors duration-200 ${
                    isActive
                      ? 'text-[#101B35] font-semibold'
                      : 'text-[#687386] hover:text-[#101B35]'
                  }`}
                >
                  <span>{item.label}</span>
                  {hasDropdown && (
                    <ChevronDown
                      className={`h-3.5 w-3.5 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-[#00B8B0]' : ''
                      }`}
                    />
                  )}
                  <span
                    className={`absolute bottom-0.5 left-3 right-3 h-0.5 rounded-full bg-gradient-to-r from-[#00B8B0] to-[#20C4D8] transition-all duration-200 ${
                      isActive ? 'opacity-100 scale-x-100' : 'opacity-0 scale-x-0 group-hover:opacity-60 group-hover:scale-x-100'
                    }`}
                  />
                </button>

                {/* Dropdown Panel */}
                {hasDropdown && isOpen && (
                  <div className="absolute left-1/2 top-full pt-2 -translate-x-1/2 z-50">
                    <div className="w-[340px] rounded-xl border border-slate-200/90 bg-white p-2.5 shadow-[0_20px_45px_rgba(16,27,53,0.12)]">
                      <div className="mb-1.5 flex items-center justify-between px-2.5 pt-1">
                        <span className="text-[11px] font-semibold uppercase tracking-wider text-[#687386]">
                          {item.dropdown === 'rails' ? 'Unified Fintech Rails' : 'Verification & KYB APIs'}
                        </span>
                        <button
                          type="button"
                          onClick={() => handleLinkClick(item.href)}
                          className="text-[11px] font-semibold text-[#00B8B0] hover:text-[#101B35] transition-colors"
                        >
                          View All
                        </button>
                      </div>
                      <div className="grid grid-cols-1 gap-0.5">
                        {item.dropdown === 'rails'
                          ? FINTECH_RAILS.map((rail) => (
                              <button
                                key={rail.id}
                                type="button"
                                onClick={() => {
                                  setOpenDropdown(null);
                                  onSelectRail(rail);
                                }}
                                className="flex items-start gap-3 rounded-lg px-2.5 py-2 text-left transition-colors hover:bg-[#F4F7FA]"
                              >
                                <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-[#00B8B0]/10 text-[#00B8B0]">
                                  <Layers className="h-3.5 w-3.5" />
                                </div>
                                <div>
                                  <div className="text-sm font-semibold text-[#172033]">{rail.title}</div>
                                  <div className="text-xs text-[#687386] line-clamp-1">{rail.subtitle}</div>
                                </div>
                              </button>
                            ))
                          : VERIFICATION_APIS.map((api) => (
                              <button
                                key={api.id}
                                type="button"
                                onClick={() => {
                                  setOpenDropdown(null);
                                  onSelectApi(api);
                                }}
                                className="flex items-start gap-3 rounded-lg px-2.5 py-2 text-left transition-colors hover:bg-[#F4F7FA]"
                              >
                                <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-[#101B35]/8 text-[#101B35]">
                                  <ShieldCheck className="h-3.5 w-3.5" />
                                </div>
                                <div>
                                  <div className="text-sm font-semibold text-[#172033]">{api.title}</div>
                                  <div className="text-xs text-[#687386] line-clamp-1">{api.subtitle}</div>
                                </div>
                              </button>
                            ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </nav>

        {/* Right: Primary CTA + Mobile Toggle */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => onOpenContact('partner')}
            className="hidden sm:inline-flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-[#00B8B0] to-[#20C4D8] px-4 py-2 text-sm font-semibold text-white shadow-sm shadow-[#00B8B0]/25 transition-all duration-200 hover:shadow-md hover:shadow-[#00B8B0]/35 hover:-translate-y-0.5 cursor-pointer"
          >
            <span>Become a Partner</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex lg:hidden items-center justify-center rounded-lg border border-slate-200 p-2 text-[#172033] hover:bg-[#F4F7FA] transition-colors"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <div
        className={`lg:hidden overflow-hidden border-t border-slate-100 bg-white transition-all duration-300 ${
          mobileOpen ? 'max-h-[82vh] opacity-100 overflow-y-auto' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="space-y-1 px-4 py-4">
          {NAV_ITEMS.map((item) => {
            if (!item.dropdown) {
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleLinkClick(item.href)}
                  className={`flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-left text-sm font-medium ${
                    activeSection === item.id
                      ? 'bg-[#F4F7FA] text-[#101B35] font-semibold'
                      : 'text-[#172033] hover:bg-[#F4F7FA]'
                  }`}
                >
                  {item.label}
                </button>
              );
            }

            const expanded = mobileAccordion === item.dropdown;
            const list = item.dropdown === 'rails' ? FINTECH_RAILS : VERIFICATION_APIS;
            return (
              <div key={item.id} className="rounded-lg border border-slate-100">
                <button
                  type="button"
                  onClick={() => setMobileAccordion(expanded ? null : item.dropdown)}
                  className="flex w-full items-center justify-between px-3 py-2.5 text-left text-sm font-medium text-[#172033]"
                >
                  <span>{item.label}</span>
                  <ChevronDown
                    className={`h-4 w-4 text-[#687386] transition-transform ${
                      expanded ? 'rotate-180 text-[#00B8B0]' : ''
                    }`}
                  />
                </button>
                {expanded && (
                  <div className="space-y-1 border-t border-slate-100 bg-[#F4F7FA]/60 px-2 py-2">
                    {list.map((entry) => (
                      <button
                        key={entry.id}
                        type="button"
                        onClick={() => {
                          setMobileOpen(false);
                          if (item.dropdown === 'rails') onSelectRail(entry);
                          else onSelectApi(entry);
                        }}
                        className="block w-full rounded-md px-3 py-1.5 text-left text-xs font-medium text-[#172033] hover:bg-white hover:text-[#00B8B0]"
                      >
                        {entry.title}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            );
          })}

          <div className="pt-3 flex flex-col gap-2">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenContact('partner');
              }}
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-[#00B8B0] to-[#20C4D8] px-4 py-2.5 text-sm font-semibold text-white"
            >
              <span>Become a Partner</span>
              <ArrowRight className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenContact('sales');
              }}
              className="flex w-full items-center justify-center rounded-lg border border-[#172B4D]/20 px-4 py-2.5 text-sm font-semibold text-[#101B35]"
            >
              Contact Sales
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
