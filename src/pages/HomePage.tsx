import React from 'react';
import { ArrowRight, ArrowUpRight, ShieldCheck, FlaskConical, Sparkles, Cpu, Lock } from 'lucide-react';
import { AstrolabeBackdrop } from '../components/AstrolabeBackdrop';
import { BENCHMARK_RECEIPTS, PUBLISHED_PAPERS, RouteId } from '../data/catalog';

interface HomePageProps {
  onNavigate: (route: RouteId) => void;
}

const TELEMETRY = [
  { value: '300M', label: 'QEC Verification Shots', detail: 'C1 [[56, 8, 7]] · 2 independent harnesses', accent: 'text-verdigris' },
  { value: '22 / 22', label: 'Lean 4 Safety Proofs', detail: 'SimplexBarrier-PCC · 8/8 CTF flags held', accent: 'text-aegean' },
  { value: '90 / 90', label: 'Closed-Book AIME 24–26', detail: '100% sweep · zero web search · zero training', accent: 'text-electrum' },
  { value: '2', label: 'Public Zenodo Releases', detail: 'Strict DOI + GitHub moat-protection gate', accent: 'text-ivory' },
];

export const HomePage: React.FC<HomePageProps> = ({ onNavigate }) => {
  const paper1 = PUBLISHED_PAPERS[0];
  const paper2 = PUBLISHED_PAPERS[1];

  return (
    <div className="animate-vitruvian-in">
      {/* HERO — THE SANCTUM GATE */}
      <section className="relative overflow-hidden border-b border-ionic">
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <AstrolabeBackdrop className="h-[680px] w-[680px] sm:h-[820px] sm:w-[820px]" />
        </div>

        <div className="relative mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2.5 badge-epistemic badge-electrum">
                <span className="h-1.5 w-1.5 rounded-full bg-electrum animate-heartbeat" />
                <span>FIRST-PRINCIPLES DISCOVERY &amp; HOSTILE VERIFICATION</span>
              </div>

              <h1 className="font-temple text-4xl sm:text-5xl lg:text-[54px] font-semibold leading-[1.12] tracking-[0.09em] text-ivory">
                VITRUVIAN LABS
              </h1>

              <p className="font-editorial text-2xl sm:text-3xl italic text-electrum/95 leading-snug">
                Invariants before interpretations. Every claim tried in court before publication.
              </p>

              <p className="max-w-2xl text-[15px] leading-relaxed text-alabaster">
                An independent scientific &amp; formal-engineering lab building{' '}
                <strong className="text-ivory font-medium">Vitruvian</strong>—an adversarial
                multi-branch discovery engine wired to 23 deterministic scientific and formal
                verifiers—to ship verifiable software in{' '}
                <strong className="text-ivory font-medium">AI safety &amp; cybersecurity</strong>,
                reproducible quantum error correction, and precision 3D creator tools.
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <button
                  type="button"
                  onClick={() => onNavigate('/research')}
                  className="btn-electrum inline-flex items-center gap-2 px-5 py-3 text-xs uppercase tracking-[0.1em]"
                >
                  <span>Published Research</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('/engineering')}
                  className="btn-ionic inline-flex items-center gap-2 px-5 py-3 text-xs uppercase tracking-[0.1em]"
                >
                  <span>AI Safety &amp; Cybersecurity</span>
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('/studio')}
                  className="btn-ionic inline-flex items-center gap-2 px-5 py-3 text-xs uppercase tracking-[0.1em]"
                >
                  <span>Creator &amp; 3D Studio</span>
                </button>
              </div>
            </div>

            {/* Right — Illuminated Brand Seal */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="card-focal p-3 max-w-[360px] w-full">
                <div className="focal-corners overflow-hidden border border-gold/25 bg-obsidian p-4">
                  <img
                    src="/assets/brand/vitruvian-labs-seal-wordmark.png"
                    alt="Vitruvian Labs Sacred Geometry Seal"
                    className="w-full h-auto rounded-stone object-contain"
                  />
                  <div className="mt-3 flex items-center justify-between border-t border-ionic pt-3 font-mono text-[10.5px] text-muted">
                    <span>SANCTUM · EST. 2026</span>
                    <span className="text-verdigris">VERIFIER-GATED</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Epistemic Telemetry Strip */}
          <div className="mt-14 grid gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
            {TELEMETRY.map((item) => (
              <div key={item.label} className="card-stone px-4 py-4 bg-marble/90">
                <div className={`font-mono text-2xl font-medium ${item.accent}`}>{item.value}</div>
                <div className="mt-1 font-temple text-xs uppercase tracking-[0.08em] text-ivory">
                  {item.label}
                </div>
                <div className="mt-1 font-mono text-[11px] text-muted leading-snug">
                  {item.detail}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* THREE DISTINCT LAB TRACKS */}
      <section className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
        <div className="mb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-electrum">
              Architecture of Vitruvian Labs
            </div>
            <h2 className="mt-1.5 font-temple text-2xl sm:text-3xl text-ivory">
              Three Strictly Separated Divisions
            </h2>
          </div>
          <p className="max-w-md text-xs font-mono text-muted leading-relaxed">
            Public research follows a hard Zenodo/GitHub gate. Safety-critical engineering stays
            cleanly separated from consumer 3D and gaming plugins.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {/* Pillar 1: Published Research */}
          <div className="card-focal p-6 flex flex-col justify-between">
            <div className="focal-corners space-y-4">
              <div className="flex items-center justify-between">
                <FlaskConical className="h-5 w-5 text-verdigris" />
                <span className="badge-epistemic badge-verdigris">Zenodo + GitHub Gate</span>
              </div>
              <h3 className="font-temple text-lg text-ivory">Published Research</h3>
              <p className="text-sm text-alabaster leading-relaxed">
                Reproducible manuscripts and open verification scripts archived with Zenodo DOIs.
                Currently featuring <strong className="text-ivory">C1 [[56, 8, 7]]</strong> magic-state
                QEC and <strong className="text-ivory">SimplexBarrier-PCC</strong>.
              </p>
              <div className="rounded-stone border border-ionic bg-basalt/70 px-3 py-2 font-mono text-[11px] text-muted flex items-center gap-2">
                <Lock className="h-3.5 w-3.5 text-electrum shrink-0" />
                <span>Unpublished R&amp;D stays private to protect commercial IP.</span>
              </div>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/research')}
              className="mt-6 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.08em] text-electrum hover:text-ivory transition-colors"
            >
              <span>Inspect Papers &amp; DOIs</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>

          {/* Pillar 2: AI Safety, Cybersecurity & Prosumer Engineering */}
          <div className="card-stone p-6 flex flex-col justify-between">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <ShieldCheck className="h-5 w-5 text-aegean" />
                <span className="badge-epistemic badge-aegean">AI Safety · Cybersecurity</span>
              </div>
              <h3 className="font-temple text-lg text-ivory">AI Safety &amp; Cybersecurity</h3>
              <p className="text-sm text-alabaster leading-relaxed">
                Formally verified runtime shields, agent airlocks, and discovery infrastructure:{' '}
                <strong className="text-ivory">SimplexBarrier-PCC v6.1</strong> (ISO C99 + Lean 4 +
                8-flag CTF) and the <strong className="text-ivory">Vitruvian v0.8</strong>{' '}
                scientific workbench.
              </p>
              <div className="flex flex-wrap gap-1.5 pt-1">
                {['AI Safety', 'Cybersecurity', 'Lean 4 / Z3', 'ISO C99'].map((chip) => (
                  <span
                    key={chip}
                    className="rounded-stone border border-ionic bg-basalt px-2 py-0.5 font-mono text-[10.5px] text-muted"
                  >
                    {chip}
                  </span>
                ))}
              </div>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/engineering')}
              className="mt-6 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.08em] text-aegean hover:text-ivory transition-colors"
            >
              <span>Explore AI Safety &amp; Workbench</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>

          {/* Pillar 3: Consumer & Creator Studio */}
          <div className="card-stone p-6 flex flex-col justify-between">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <Sparkles className="h-5 w-5 text-electrum" />
                <span className="badge-epistemic badge-electrum">Consumer · 3D / Plugins</span>
              </div>
              <h3 className="font-temple text-lg text-ivory">Creator &amp; Gaming Studio</h3>
              <p className="text-sm text-alabaster leading-relaxed">
                Dedicated lane for 3D artists, optical fabricators, and game developers:{' '}
                <strong className="text-ivory">LumaSculpt v1.0</strong> (caustic lenses + Blender
                add-on) and <strong className="text-ivory">AegisDrape v1.0</strong> (zero-explosion
                CPU cloth + Daz bridge).
              </p>
              <div className="flex flex-wrap gap-1.5 pt-1">
                {['Blender 3.6/4.x', 'Daz Studio', 'Watertight STL', 'CPU C++17'].map((chip) => (
                  <span
                    key={chip}
                    className="rounded-stone border border-ionic bg-basalt px-2 py-0.5 font-mono text-[10.5px] text-muted"
                  >
                    {chip}
                  </span>
                ))}
              </div>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/studio')}
              className="mt-6 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.08em] text-electrum hover:text-ivory transition-colors"
            >
              <span>Visit Creator Studio</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </section>

      <hr className="divider-fluted mx-auto max-w-6xl" />

      {/* FLAGSHIP VERIFIED SPOTLIGHT (ZENODO / GITHUB RELEASES) */}
      <section className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
        <div className="mb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-verdigris">
              Flagship Reproducible Releases
            </div>
            <h2 className="mt-1.5 font-temple text-2xl sm:text-3xl text-ivory">
              Don’t Trust Our Swarm — Run the Verifier
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('/research')}
            className="btn-ionic px-4 py-2 text-xs font-mono uppercase tracking-[0.08em]"
          >
            Full Research Ledger →
          </button>
        </div>

        <div className="grid gap-8 lg:grid-cols-2">
          {[paper1, paper2].map((paper) => (
            <article key={paper.id} className="card-stone overflow-hidden flex flex-col justify-between">
              <div>
                <div className="border-b border-ionic bg-basalt/50 p-4">
                  <img
                    src={paper.figurePath}
                    alt={paper.title}
                    className="w-full h-56 object-contain rounded-stone bg-obsidian/80 p-2"
                  />
                </div>
                <div className="p-6 space-y-4">
                  <span
                    className={`badge-epistemic ${
                      paper.badgeTone === 'verdigris' ? 'badge-verdigris' : 'badge-aegean'
                    }`}
                  >
                    {paper.tag}
                  </span>
                  <h3 className="font-temple text-xl text-ivory leading-snug">{paper.title}</h3>
                  <p className="text-sm text-alabaster leading-relaxed">{paper.subtitle}</p>
                  <div className="grid grid-cols-2 gap-3 pt-1">
                    {paper.headlineMetrics.slice(0, 2).map((m) => (
                      <div key={m.label} className="rounded-stone border border-ionic bg-basalt/60 p-3">
                        <div className="font-mono text-base font-medium text-electrum">{m.value}</div>
                        <div className="font-mono text-[10.5px] uppercase text-ivory mt-0.5">
                          {m.label}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="border-t border-ionic bg-basalt/40 px-6 py-4 flex flex-wrap items-center gap-3">
                <a
                  href={paper.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 font-mono text-xs text-ivory hover:text-electrum transition-colors"
                >
                  <span>GitHub Repo</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
                <span className="text-ionic">|</span>
                <a
                  href={paper.doiUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 font-mono text-xs text-verdigris hover:text-ivory transition-colors"
                >
                  <span>Zenodo DOI</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
                {paper.secondaryGithubUrl && (
                  <>
                    <span className="text-ionic">|</span>
                    <a
                      href={paper.secondaryGithubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 font-mono text-xs text-electrum hover:text-ivory transition-colors"
                    >
                      <span>8-Flag CTF</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* CLOSED-BOOK BENCHMARK STRIP */}
      <section className="mx-auto max-w-6xl px-5 pb-8 sm:px-8">
        <div className="card-focal p-6 sm:p-8">
          <div className="focal-corners">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
              <div className="flex items-center gap-3">
                <Cpu className="h-5 w-5 text-electrum" />
                <div>
                  <div className="font-mono text-[11px] uppercase tracking-[0.12em] text-electrum">
                    Vitruvian Inference-Time Search + Deterministic Verifiers
                  </div>
                  <h2 className="font-temple text-xl text-ivory">
                    Closed-Book Receipts (Zero Weight Training · Zero Web Search)
                  </h2>
                </div>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('/engineering')}
                className="btn-ionic px-4 py-2 text-xs font-mono uppercase tracking-[0.08em]"
              >
                Inspect Vitruvian v0.8 →
              </button>
            </div>

            <div className="grid gap-4 md:grid-cols-3">
              {BENCHMARK_RECEIPTS.map((b) => (
                <div key={b.benchmark} className="rounded-stone border border-ionic bg-basalt/70 p-4">
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="font-mono text-xl text-verdigris font-medium">{b.score}</span>
                    <span className="font-mono text-xs text-electrum">{b.rate}</span>
                  </div>
                  <div className="mt-1.5 font-temple text-xs uppercase tracking-[0.06em] text-ivory">
                    {b.benchmark}
                  </div>
                  <p className="mt-1.5 font-mono text-[11px] text-muted leading-relaxed">
                    {b.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
