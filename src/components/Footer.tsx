import React from 'react';
import { ArrowUpRight, Mail } from 'lucide-react';
import { LAB_CONTACT, RouteId } from '../data/catalog';

interface FooterProps {
  onNavigate: (route: RouteId) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="mt-20 border-t border-ionic bg-marble/80">
      <hr className="divider-fluted" />
      <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          {/* Seal & Positioning */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3.5">
              <img
                src="/assets/brand/vitruvian-labs-minimal-monogram.png"
                alt="Vitruvian Labs Monogram"
                className="h-11 w-11 rounded-stone border border-gold/30 object-cover"
              />
              <div>
                <div className="font-temple text-base font-semibold tracking-[0.14em] text-ivory">
                  VITRUVIAN LABS
                </div>
                <div className="font-mono text-[11px] text-electrum">
                  INVARIANTS BEFORE INTERPRETATIONS
                </div>
              </div>
            </div>
            <p className="text-sm text-alabaster leading-relaxed max-w-md">
              Independent scientific discovery &amp; formal verification lab founded by{' '}
              <span className="text-ivory">{LAB_CONTACT.founder}</span>. Only papers independently
              archived on Zenodo and/or public GitHub are disclosed on this domain.
            </p>
          </div>

          {/* Navigation Columns */}
          <div className="md:col-span-3 space-y-3">
            <div className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted">
              Tracks
            </div>
            <ul className="space-y-2 text-sm">
              {[
                { route: '/research' as RouteId, label: 'Published Research (Zenodo)' },
                { route: '/engineering' as RouteId, label: 'AI Safety, Cybersecurity & Engineering' },
                { route: '/studio' as RouteId, label: 'Consumer & Creator Studio' },
                { route: '/mission' as RouteId, label: 'Mission, Epistemics & Contact' },
              ].map((link) => (
                <li key={link.route}>
                  <button
                    type="button"
                    onClick={() => onNavigate(link.route)}
                    className="text-alabaster hover:text-electrum transition-colors text-left"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Verified External Archives */}
          <div className="md:col-span-4 space-y-3">
            <div className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted">
              Public Archives &amp; Contact
            </div>
            <div className="space-y-2.5 text-sm">
              <a
                href={`mailto:${LAB_CONTACT.email}`}
                className="flex items-center gap-2 text-ivory hover:text-electrum transition-colors font-mono text-xs"
              >
                <Mail className="h-3.5 w-3.5 text-electrum" />
                <span>{LAB_CONTACT.email}</span>
              </a>
              <a
                href="https://github.com/RHexarn/Vitruvian-paper1"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-1.5 text-alabaster hover:text-electrum transition-colors text-xs font-mono"
              >
                <span>GitHub · RHexarn/Vitruvian-paper1</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <a
                href="https://github.com/RHexarn/SimplexBarrier-PCC"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-1.5 text-alabaster hover:text-electrum transition-colors text-xs font-mono"
              >
                <span>GitHub · RHexarn/SimplexBarrier-PCC</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <a
                href="https://github.com/RHexarn/SimplexBarrier-Challenge"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-1.5 text-alabaster hover:text-electrum transition-colors text-xs font-mono"
              >
                <span>CTF · RHexarn/SimplexBarrier-Challenge</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>

        <hr className="divider-fluted my-8" />

        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs font-mono text-muted">
          <div>© {new Date().getFullYear()} Vitruvian Labs · vitruvianlabs.net</div>
          <div className="text-[11px]">
            Strict Disclosure Policy: Zenodo DOI &amp; Public GitHub Gate Active
          </div>
        </div>
      </div>
    </footer>
  );
};
