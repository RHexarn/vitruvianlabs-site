import React, { useState } from 'react';
import { Menu, X, Mail } from 'lucide-react';
import { LAB_CONTACT, RouteId } from '../data/catalog';

interface NavbarProps {
  currentRoute: RouteId;
  onNavigate: (route: RouteId) => void;
}

const NAV_ITEMS: { route: RouteId; label: string; tag?: string }[] = [
  { route: '/', label: 'Sanctum' },
  { route: '/research', label: 'Research', tag: 'Zenodo' },
  { route: '/engineering', label: 'AI Safety & Eng', tag: 'Cybersecurity' },
  { route: '/studio', label: 'Creator Studio', tag: '3D / Plugins' },
  { route: '/mission', label: 'Mission' },
];

export const Navbar: React.FC<NavbarProps> = ({ currentRoute, onNavigate }) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNav = (route: RouteId) => {
    onNavigate(route);
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-ionic bg-obsidian/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3.5 sm:px-8">
        {/* Brand Crest */}
        <button
          type="button"
          onClick={() => handleNav('/')}
          className="group flex items-center gap-3 text-left focus-visible:outline-none"
        >
          <img
            src="/assets/brand/vitruvian-labs-astrolabe-crest.png"
            alt="Vitruvian Labs Astrolabe Crest"
            className="h-9 w-9 rounded-stone border border-gold/30 object-cover transition-transform duration-mid ease-architectural group-hover:scale-105"
          />
          <div>
            <div className="font-temple text-sm font-semibold tracking-[0.14em] text-ivory group-hover:text-electrum transition-colors">
              VITRUVIAN LABS
            </div>
            <div className="font-mono text-[10px] tracking-[0.12em] text-muted uppercase">
              vitruvianlabs.net
            </div>
          </div>
        </button>

        {/* Desktop Nav */}
        <nav aria-label="Primary" className="hidden md:flex items-center gap-1">
          {NAV_ITEMS.map((item) => {
            const active = currentRoute === item.route;
            return (
              <button
                key={item.route}
                type="button"
                onClick={() => handleNav(item.route)}
                className={`relative px-3.5 py-2 text-xs font-medium tracking-[0.06em] uppercase transition-colors duration-fast ease-architectural rounded-stone ${
                  active
                    ? 'text-electrum bg-tint-electrum border border-gold/35'
                    : 'text-alabaster hover:text-ivory border border-transparent hover:border-ionic'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Contact Action + Mobile Menu Trigger */}
        <div className="flex items-center gap-2.5">
          <a
            href={`mailto:${LAB_CONTACT.email}`}
            className="hidden sm:inline-flex items-center gap-2 btn-ionic px-3.5 py-2 text-xs font-mono tracking-wide"
          >
            <Mail className="h-3.5 w-3.5 text-electrum" />
            <span>Contact</span>
          </a>

          <button
            type="button"
            aria-label="Toggle navigation"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden btn-ionic p-2"
          >
            {mobileOpen ? <X className="h-4 w-4 text-electrum" /> : <Menu className="h-4 w-4 text-ivory" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-ionic bg-marble px-5 py-4 space-y-2 animate-vitruvian-in">
          {NAV_ITEMS.map((item) => {
            const active = currentRoute === item.route;
            return (
              <button
                key={item.route}
                type="button"
                onClick={() => handleNav(item.route)}
                className={`flex w-full items-center justify-between px-3.5 py-2.5 rounded-stone text-left text-xs font-medium uppercase tracking-[0.08em] ${
                  active
                    ? 'bg-tint-electrum text-electrum border border-gold/35'
                    : 'text-alabaster border border-ionic bg-basalt/60'
                }`}
              >
                <span>{item.label}</span>
                {item.tag && <span className="font-mono text-[10px] text-muted">{item.tag}</span>}
              </button>
            );
          })}
          <a
            href={`mailto:${LAB_CONTACT.email}`}
            className="flex w-full items-center justify-center gap-2 btn-electrum px-4 py-2.5 text-xs uppercase tracking-[0.08em]"
          >
            <Mail className="h-3.5 w-3.5" />
            <span>{LAB_CONTACT.email}</span>
          </a>
        </div>
      )}
    </header>
  );
};
