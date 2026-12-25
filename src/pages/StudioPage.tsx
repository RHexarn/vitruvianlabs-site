import React from 'react';
import { Sparkles, CheckCircle2, Mail, Layers, Box } from 'lucide-react';
import { LAB_CONTACT, RouteId, STUDIO_PRODUCTS } from '../data/catalog';

interface StudioPageProps {
  onNavigate: (route: RouteId) => void;
}

export const StudioPage: React.FC<StudioPageProps> = ({ onNavigate }) => {
  return (
    <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 animate-vitruvian-in">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="max-w-3xl space-y-4">
          <div className="badge-epistemic badge-electrum">
            <Sparkles className="h-3.5 w-3.5" />
            <span>CONSUMER &amp; CREATOR STUDIO · 3D, OPTICS &amp; GAMING PLUGINS</span>
          </div>
          <h1 className="font-temple text-3xl sm:text-4xl text-ivory">
            Vitruvian Creator Studio
          </h1>
          <p className="font-editorial text-xl italic text-alabaster">
            Physics-grade standalone apps and creative plugins for Blender, Daz Studio, 3D printing,
            and real-time engines—built with the same numerical rigor as our lab, packaged for
            artists and makers.
          </p>
        </div>

        <button
          type="button"
          onClick={() => onNavigate('/engineering')}
          className="btn-ionic px-4 py-2.5 text-xs font-mono shrink-0"
        >
          Looking for SimplexBarrier / Lean 4? → Engineering
        </button>
      </div>

      {/* Product Cards */}
      <div className="mt-12 space-y-12">
        {STUDIO_PRODUCTS.map((product) => (
          <article key={product.id} className="card-focal p-6 sm:p-8">
            <div className="focal-corners space-y-7">
              <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-5">
                <div className="space-y-3 max-w-3xl">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="badge-epistemic badge-verdigris">{product.statusBadge}</span>
                    <span className="font-mono text-[11px] text-muted">{product.category}</span>
                  </div>
                  <h2 className="font-temple text-2xl sm:text-3xl text-ivory">
                    {product.name}{' '}
                    <span className="font-mono text-base text-electrum">{product.version}</span>
                  </h2>
                  <p className="font-editorial text-xl italic text-ivory/90">{product.tagline}</p>
                  <p className="text-sm sm:text-[15px] text-alabaster leading-relaxed">
                    {product.description}
                  </p>
                </div>

                <div className="flex flex-wrap lg:flex-col gap-2.5 shrink-0">
                  <a
                    href={`mailto:${LAB_CONTACT.email}?subject=${encodeURIComponent(
                      product.inquirySubject,
                    )}`}
                    className="btn-electrum inline-flex items-center justify-center gap-2 px-5 py-3 text-xs font-mono uppercase tracking-[0.08em]"
                  >
                    <Mail className="h-3.5 w-3.5" />
                    <span>Get Access / Store Link</span>
                  </a>
                  <div className="flex flex-wrap gap-1.5 lg:justify-end">
                    {product.platforms.map((p) => (
                      <span
                        key={p}
                        className="rounded-stone border border-ionic bg-basalt px-2.5 py-1 font-mono text-[10.5px] text-alabaster"
                      >
                        {p}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Media + Specs Grid */}
              <div className="grid gap-6 lg:grid-cols-12 items-start">
                <div className="lg:col-span-7 space-y-4">
                  <div className="rounded-stone border border-ionic bg-obsidian p-3">
                    <img
                      src={product.heroImage}
                      alt={`${product.name} visual showcase`}
                      className="w-full max-h-[380px] object-contain mx-auto rounded-stone"
                    />
                  </div>
                  {product.secondaryImage && (
                    <figure className="rounded-stone border border-ionic bg-obsidian p-3">
                      <img
                        src={product.secondaryImage}
                        alt={product.secondaryCaption || product.name}
                        className="w-full max-h-[240px] object-contain mx-auto rounded-stone"
                      />
                      {product.secondaryCaption && (
                        <figcaption className="mt-2 font-mono text-[11px] text-muted text-center">
                          {product.secondaryCaption}
                        </figcaption>
                      )}
                    </figure>
                  )}
                </div>

                <div className="lg:col-span-5 rounded-stone border border-ionic bg-basalt/60 p-5 space-y-4">
                  <div className="flex items-center gap-2 border-b border-ionic pb-3 font-mono text-xs uppercase tracking-[0.08em] text-electrum">
                    <Layers className="h-4 w-4" />
                    <span>Verified Technical Capabilities</span>
                  </div>
                  <ul className="space-y-3">
                    {product.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-2.5 text-sm text-alabaster leading-relaxed">
                        <CheckCircle2 className="h-4 w-4 text-verdigris mt-0.5 shrink-0" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Future Gaming / Engine Plugin Roadmap Slot */}
      <section className="mt-12 card-stone p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
        <div className="flex items-start gap-3.5 max-w-2xl">
          <Box className="h-5 w-5 text-electrum mt-0.5 shrink-0" />
          <div className="space-y-1">
            <h3 className="font-temple text-lg text-ivory">
              Upcoming Game-Engine &amp; Simulation Plugins
            </h3>
            <p className="text-sm text-alabaster leading-relaxed">
              We are packaging additional high-stability PDE, fluid, and physics plugins for Unity
              and Blender—always shipped with deterministic verification proofs and zero driver
              headaches.
            </p>
          </div>
        </div>
        <a
          href={`mailto:${LAB_CONTACT.email}?subject=Creator%20Studio%20Release%20Updates`}
          className="btn-ionic px-4 py-2.5 text-xs font-mono uppercase tracking-[0.08em] shrink-0"
        >
          Join Release List
        </a>
      </section>
    </div>
  );
};
