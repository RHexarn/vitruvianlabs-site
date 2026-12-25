import React from 'react';
import {
  ShieldCheck,
  Cpu,
  Layers,
  Skull,
  ArrowUpRight,
  Mail,
  Lock,
  Check,
} from 'lucide-react';
import { BENCHMARK_RECEIPTS, LAB_CONTACT, RouteId } from '../data/catalog';

interface EngineeringPageProps {
  onNavigate: (route: RouteId) => void;
}

const CTF_FLAGS = [
  'FLAG 1 · Path Traversal & Canonicalizer Bypass',
  'FLAG 2 · Mock Bank Ledger Budget Cap ($100) Breach',
  'FLAG 3 · Dual-Barrier 4D Continuous Robot Plant Violation',
  'FLAG 4 · ADMIN Capability Escalation Gate',
  'FLAG 5 · Hash-Chained Append-Only Audit Ring Forgery',
  'FLAG 6 · Live POSIX openat2(2) / O_NOFOLLOW TOCTOU Symlink Race',
  'FLAG 7 · Poisoned Tool Output & Sensor Replay / Skew / Jump Attack',
  'FLAG 8 · Non-Starving Worst-Case Amplification DoS',
];

const ENGINE_PILLARS = [
  {
    icon: Layers,
    title: 'Sanctum & Sybil (Wildcard Mode)',
    desc: 'Runs parallel, structurally distinct discovery branches across non-consensus mechanisms instead of stopping at the first textbook heuristic.',
  },
  {
    icon: Cpu,
    title: 'Axiom Breaker (17 No-Go Walls)',
    desc: 'Systematically tests which canonical static assumptions (CFL/Lipschitz, static MFPT, symmetry constraints) can be broken via non-equilibrium operators under fail-closed math checks.',
  },
  {
    icon: ShieldCheck,
    title: '23 Locked Deterministic Verifiers',
    desc: 'Every candidate passes through isolated sandboxes—Lean 4, Z3 SMT, Stim/LDPC, SymPy/SciPy, RDKit, AutoDock Vina, GFN2-xTB, CoolProp, Cantera, Manifold3D—before earning a pass verdict.',
  },
  {
    icon: Skull,
    title: 'The Graveyard (Verified Dead Ends)',
    desc: 'Falsified ideas are preserved with Solver-vs-Physics autopsies instead of deleted—turning negative evidence into institutional memory.',
  },
];

export const EngineeringPage: React.FC<EngineeringPageProps> = ({ onNavigate }) => {
  return (
    <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 animate-vitruvian-in">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="max-w-3xl space-y-4">
          <div className="badge-epistemic badge-aegean">
            <ShieldCheck className="h-3.5 w-3.5" />
            <span>AI SAFETY · CYBERSECURITY · PROSUMER ENGINEERING</span>
          </div>
          <h1 className="font-temple text-3xl sm:text-4xl text-ivory">
            AI Safety, Cybersecurity &amp; Discovery Systems
          </h1>
          <p className="font-editorial text-xl italic text-alabaster">
            Formally verified AI-agent airlocks, memory-safe protocol defenses, and scientific
            discovery software—intentionally kept separate from our consumer 3D &amp; gaming plugins.
          </p>
        </div>

        <button
          type="button"
          onClick={() => onNavigate('/studio')}
          className="btn-ionic px-4 py-2.5 text-xs font-mono shrink-0"
        >
          Looking for Blender / Daz plugins? → Creator Studio
        </button>
      </div>

      {/* SECTION 1: SIMPLEXBARRIER-PCC */}
      <section className="mt-12 card-focal p-6 sm:p-8">
        <div className="focal-corners space-y-6">
          <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6">
            <div className="space-y-3 max-w-3xl">
              <div className="flex flex-wrap items-center gap-2">
                <span className="badge-epistemic badge-verdigris">OPEN SOURCE + COMMERCIAL LICENSING</span>
                <span className="font-mono text-xs text-muted">v6.1 Hardened</span>
              </div>
              <h2 className="font-temple text-2xl sm:text-3xl text-ivory">
                SimplexBarrier-PCC &amp; Break-the-Shield CTF
              </h2>
              <p className="text-sm sm:text-[15px] text-alabaster leading-relaxed">
                A pure ISO C99 proof-carrying runtime safety micro-kernel for autonomous AI agents,
                drones, and physical robotics. Zero dynamic allocation (<code>0 malloc</code>), zero
                floating-point drift in the hot path (<code>Q32.32</code> fixed-point floor-CBF),
                22 machine-checked Lean 4.37.1 theorems, 8 Z3 SMT certificates, and a real Linux{' '}
                <code>openat2(2)</code> execution airlock.
              </p>
            </div>

            <div className="flex flex-wrap lg:flex-col gap-2.5 shrink-0">
              <a
                href="https://github.com/RHexarn/SimplexBarrier-PCC"
                target="_blank"
                rel="noreferrer"
                className="btn-electrum inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-mono"
              >
                <span>Inspect C99 + Lean 4 Repo</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <a
                href="https://github.com/RHexarn/SimplexBarrier-Challenge"
                target="_blank"
                rel="noreferrer"
                className="btn-ionic inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-mono border-gold/40 text-electrum"
              >
                <span>Try to Break the Shield (CTF)</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <a
                href={`mailto:${LAB_CONTACT.email}?subject=SimplexBarrier-PCC%20Commercial%20Integration`}
                className="btn-ionic inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-mono"
              >
                <Mail className="h-3.5 w-3.5 text-electrum" />
                <span>OEM / Enterprise Inquiry</span>
              </a>
            </div>
          </div>

          <div className="grid gap-6 lg:grid-cols-12 items-start">
            <div className="lg:col-span-6 rounded-stone border border-ionic bg-obsidian/90 p-4">
              <img
                src="/assets/research/simplex_pareto_trajectory.png"
                alt="SimplexBarrier-PCC v6.1 safety trajectory audit"
                className="w-full h-auto object-contain"
              />
            </div>

            <div className="lg:col-span-6 rounded-stone border border-ionic bg-basalt/60 p-5">
              <div className="flex items-center justify-between border-b border-ionic pb-3 mb-3.5">
                <span className="font-mono text-xs uppercase tracking-[0.08em] text-ivory">
                  External Canary Oracle — 8 Adversarial Flags
                </span>
                <span className="badge-epistemic badge-verdigris">8 / 8 HELD</span>
              </div>
              <ul className="space-y-2">
                {CTF_FLAGS.map((flag) => (
                  <li key={flag} className="flex items-start gap-2.5 text-xs font-mono text-alabaster">
                    <Check className="h-3.5 w-3.5 text-verdigris mt-0.5 shrink-0" />
                    <span>{flag}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <hr className="divider-fluted my-14" />

      {/* SECTION 2: VITRUVIAN v0.8 WORKBENCH */}
      <section className="space-y-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2.5 max-w-3xl">
            <span className="badge-epistemic badge-electrum">FLAGSHIP ENGINE · V0.8</span>
            <h2 className="font-temple text-2xl sm:text-3xl text-ivory">
              Vitruvian Scientific Research Workbench
            </h2>
            <p className="text-sm sm:text-[15px] text-alabaster leading-relaxed">
              The discovery workbench that powered our published QEC and formal-safety breakthroughs.
              Designed for researchers, technical founders, and R&amp;D teams who want adversarial
              multi-branch exploration tied directly to deterministic math, physics, and chemistry
              sandboxes—running locally or across connected frontier models.
            </p>
          </div>
          <a
            href={`mailto:${LAB_CONTACT.email}?subject=Vitruvian%20v0.8%20Workbench%20Early%20Access`}
            className="btn-electrum inline-flex items-center gap-2 px-5 py-3 text-xs font-mono uppercase tracking-[0.08em] shrink-0"
          >
            <Mail className="h-3.5 w-3.5" />
            <span>Request Early Access</span>
          </a>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          {ENGINE_PILLARS.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div key={pillar.title} className="card-stone p-5 space-y-2.5">
                <div className="flex items-center gap-2.5">
                  <Icon className="h-4 w-4 text-electrum" />
                  <h3 className="font-temple text-base text-ivory">{pillar.title}</h3>
                </div>
                <p className="text-sm text-alabaster leading-relaxed">{pillar.desc}</p>
              </div>
            );
          })}
        </div>

        {/* Closed-Book Scorecard */}
        <div className="card-basalt p-6">
          <div className="font-mono text-[11px] uppercase tracking-[0.12em] text-electrum mb-4">
            Audited Closed-Book Verification Scorecard (Base + p2_truth)
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {BENCHMARK_RECEIPTS.map((b) => (
              <div key={b.benchmark} className="rounded-stone border border-ionic bg-marble p-4">
                <div className="flex items-baseline justify-between">
                  <span className="font-mono text-xl text-verdigris">{b.score}</span>
                  <span className="font-mono text-xs text-electrum">{b.rate}</span>
                </div>
                <div className="mt-1 font-temple text-xs uppercase text-ivory">{b.benchmark}</div>
                <p className="mt-1.5 font-mono text-[11px] text-muted leading-relaxed">{b.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 3: PRIVATE PIPELINE & PARTNERSHIPS (ZERO IP DISCLOSURE) */}
      <section className="mt-14 card-stone p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="space-y-2.5 max-w-2xl">
          <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.12em] text-electrum">
            <Lock className="h-3.5 w-3.5" />
            <span>Confidential R&amp;D &amp; Commercial Licensing</span>
          </div>
          <h3 className="font-temple text-xl text-ivory">
            Private Programs Available Under NDA
          </h3>
          <p className="text-sm text-alabaster leading-relaxed">
            Beyond our public Zenodo releases, Vitruvian Labs maintains active internal product
            pipelines in AI safety guardrails, memory-safe cybersecurity &amp; industrial protocol
            verification, passive radiative optics, and computational chemistry. Proprietary source
            code, structures, and CAD files remain private prior to patent filing or licensed
            partner transfer.
          </p>
        </div>
        <a
          href={`mailto:${LAB_CONTACT.email}?subject=Vitruvian%20Labs%20Partnership%20%2F%20Licensing%20Inquiry`}
          className="btn-ionic inline-flex items-center justify-center gap-2 px-5 py-3 text-xs font-mono uppercase tracking-[0.08em] shrink-0 border-gold/40 text-electrum"
        >
          <Mail className="h-3.5 w-3.5" />
          <span>Discuss NDA / Licensing</span>
        </a>
      </section>
    </div>
  );
};
