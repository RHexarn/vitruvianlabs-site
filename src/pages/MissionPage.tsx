import React from 'react';
import { Mail, ArrowUpRight, Compass, ShieldAlert, Scale } from 'lucide-react';
import { LAB_CONTACT } from '../data/catalog';

const PRINCIPLES = [
  {
    icon: Compass,
    title: 'Invariants Before Interpretations',
    body: 'Separate raw physical laws, conservation equations, and direct empirical measurements from textbook consensus overlays before generating hypotheses.',
  },
  {
    icon: ShieldAlert,
    title: 'Hostile Self-Falsification',
    body: 'Every promising discovery is attacked by independent referees, clean-room rewrites, and deterministic verifiers. Catching our own bugs before publication is the core product.',
  },
  {
    icon: Scale,
    title: 'Epistemic Honesty & Open Receipts',
    body: 'Simulation is labeled simulation; formally proven theorems ship with Lean 4 / Z3 scripts; and private R&D stays private until it clears our verification and IP gates.',
  },
];

const CONTACT_CHANNELS = [
  {
    title: 'Peer Review & Reproduction',
    desc: 'Cross-checking C1 [[56,8,7]] noise weights, SimplexBarrier-PCC proofs, or reporting a CTF break.',
    subject: 'Peer Review / Verification Inquiry',
  },
  {
    title: 'AI Safety, Cybersecurity & OEM Licensing',
    desc: 'Integrating SimplexBarrier-PCC, memory-safe cybersecurity parsers, Vitruvian Workbench access, or NDA licensing.',
    subject: 'AI Safety / Cybersecurity / OEM Licensing Inquiry',
  },
  {
    title: 'Creator Studio & Plugins',
    desc: 'LumaSculpt, AegisDrape, studio seat licensing, Blender/Daz support, and distribution.',
    subject: 'Creator Studio Support / Licensing',
  },
  {
    title: 'Academic & Wet-Lab Collaborations',
    desc: 'CRO validation partners and university groups interested in testing verified physical or chemical candidates.',
    subject: 'Research & Wet-Lab Collaboration',
  },
];

export const MissionPage: React.FC = () => {
  return (
    <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 animate-vitruvian-in">
      {/* Founder & Ethos Hero */}
      <div className="grid gap-10 lg:grid-cols-12 items-center">
        <div className="lg:col-span-8 space-y-5">
          <div className="badge-epistemic badge-electrum">MISSION · EPISTEMICS · CONTACT</div>
          <h1 className="font-temple text-3xl sm:text-4xl text-ivory">
            One Human, An Adversarial Verification Swarm, Zero Hype
          </h1>
          <p className="font-editorial text-2xl italic text-electrum/95 leading-snug">
            “Did we hit a law of physics, or did we just accept a convenient symmetry?”
          </p>
          <p className="text-sm sm:text-[15px] text-alabaster leading-relaxed">
            Vitruvian Labs was founded by <strong className="text-ivory">{LAB_CONTACT.founder}</strong>{' '}
            to test a simple thesis: a tiny, disciplined team wielding first-principles search and
            hard deterministic verifiers can uncover genuine scientific and engineering advances
            that conventional consensus workflows overlook.
          </p>
          <p className="text-sm sm:text-[15px] text-alabaster leading-relaxed">
            Our long-term objective is broad, low-cost scientific innovation—building self-funding
            software across <strong className="text-ivory">AI safety &amp; cybersecurity</strong>,
            engineering tools, and creator plugins that finance ambitious, verifiable research in
            quantum error correction, optics, and human health.
          </p>
        </div>

        <div className="lg:col-span-4 flex justify-center">
          <div className="card-focal p-3 max-w-[290px] w-full">
            <div className="focal-corners border border-gold/25 bg-obsidian p-3">
              <img
                src="/assets/brand/vitruvian-labs-adastra-emblem.png"
                alt="Vitruvian Labs Ad Astra Emblem"
                className="w-full h-auto rounded-stone object-contain"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Three Epistemic Principles */}
      <section className="mt-14 grid gap-5 md:grid-cols-3">
        {PRINCIPLES.map((p) => {
          const Icon = p.icon;
          return (
            <div key={p.title} className="card-stone p-6 space-y-3">
              <Icon className="h-5 w-5 text-electrum" />
              <h2 className="font-temple text-base text-ivory">{p.title}</h2>
              <p className="text-sm text-alabaster leading-relaxed">{p.body}</p>
            </div>
          );
        })}
      </section>

      <hr className="divider-fluted my-14" />

      {/* Contact Matrix */}
      <section className="space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-electrum">
              Direct Lab Inbox
            </div>
            <h2 className="mt-1.5 font-temple text-2xl sm:text-3xl text-ivory">
              Reach Vitruvian Labs
            </h2>
          </div>
          <a
            href={`mailto:${LAB_CONTACT.email}`}
            className="btn-electrum inline-flex items-center gap-2 px-5 py-3 text-xs font-mono"
          >
            <Mail className="h-4 w-4" />
            <span>{LAB_CONTACT.email}</span>
          </a>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          {CONTACT_CHANNELS.map((c) => (
            <a
              key={c.title}
              href={`mailto:${LAB_CONTACT.email}?subject=${encodeURIComponent(c.subject)}`}
              className="group card-stone p-5 flex items-start justify-between gap-4 hover:border-gold/45"
            >
              <div className="space-y-1.5">
                <h3 className="font-temple text-base text-ivory group-hover:text-electrum transition-colors">
                  {c.title}
                </h3>
                <p className="text-sm text-alabaster leading-relaxed">{c.desc}</p>
              </div>
              <ArrowUpRight className="h-4 w-4 text-muted group-hover:text-electrum shrink-0 mt-1 transition-colors" />
            </a>
          ))}
        </div>
      </section>
    </div>
  );
};
