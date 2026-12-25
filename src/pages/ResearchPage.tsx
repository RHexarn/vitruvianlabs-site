import React from 'react';
import { ArrowUpRight, AlertTriangle, Lock, CheckCircle2 } from 'lucide-react';
import { CopyCodeBlock } from '../components/CopyCodeBlock';
import { PUBLISHED_PAPERS } from '../data/catalog';

export const ResearchPage: React.FC = () => {
  return (
    <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 animate-vitruvian-in">
      {/* Header */}
      <div className="max-w-3xl space-y-4">
        <div className="badge-epistemic badge-verdigris">
          <CheckCircle2 className="h-3.5 w-3.5" />
          <span>PUBLIC RESEARCH LEDGER · ZENODO + GITHUB GATE</span>
        </div>
        <h1 className="font-temple text-3xl sm:text-4xl text-ivory">Published Research</h1>
        <p className="font-editorial text-xl italic text-alabaster">
          Only papers accompanied by an immutable Zenodo archive and reproducible public code appear
          on this page.
        </p>
      </div>

      {/* Explicit Moat Policy Callout */}
      <div className="mt-8 rounded-stone border border-gold/30 bg-tint-electrum px-5 py-4 flex items-start gap-3.5">
        <Lock className="h-4 w-4 text-electrum mt-0.5 shrink-0" />
        <p className="text-xs sm:text-sm text-alabaster leading-relaxed">
          <strong className="text-ivory font-medium">Publication &amp; IP Policy:</strong> To
          protect commercializable discoveries and pending filings, Vitruvian Labs publishes a
          manuscript on <span className="font-mono text-electrum">vitruvianlabs.net</span> only when
          we simultaneously archive it on Zenodo and/or release its verification harness on GitHub.
        </p>
      </div>

      {/* Papers List */}
      <div className="mt-12 space-y-14">
        {PUBLISHED_PAPERS.map((paper, idx) => (
          <article key={paper.id} className="card-focal p-6 sm:p-8">
            <div className="focal-corners space-y-8">
              {/* Top Meta + External Links */}
              <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-5">
                <div className="space-y-3 max-w-3xl">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span
                      className={`badge-epistemic ${
                        paper.badgeTone === 'verdigris' ? 'badge-verdigris' : 'badge-aegean'
                      }`}
                    >
                      {paper.tag}
                    </span>
                    <span className="font-mono text-[11px] text-muted">{paper.date}</span>
                  </div>
                  <h2 className="font-temple text-2xl sm:text-[26px] text-ivory leading-snug">
                    {idx + 1}. {paper.title}
                  </h2>
                  <p className="text-sm sm:text-[15px] text-alabaster leading-relaxed">
                    {paper.summary}
                  </p>
                </div>

                <div className="flex flex-wrap lg:flex-col gap-2.5 shrink-0">
                  <a
                    href={paper.doiUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-electrum inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-mono"
                  >
                    <span>Zenodo · {paper.doiLabel}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                  <a
                    href={paper.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-ionic inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-mono"
                  >
                    <span>GitHub Verification Repo</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                  {paper.secondaryGithubUrl && (
                    <a
                      href={paper.secondaryGithubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="btn-ionic inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-mono border-gold/40 text-electrum"
                    >
                      <span>{paper.secondaryGithubLabel}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
              </div>

              {/* Headline Metrics Grid */}
              <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
                {paper.headlineMetrics.map((m) => (
                  <div key={m.label} className="rounded-stone border border-ionic bg-basalt/70 p-4">
                    <div className="font-mono text-xl font-medium text-electrum">{m.value}</div>
                    <div className="mt-1 font-mono text-[11px] uppercase tracking-[0.06em] text-ivory">
                      {m.label}
                    </div>
                    <div className="mt-1 text-xs text-muted leading-snug">{m.note}</div>
                  </div>
                ))}
              </div>

              {/* Figures */}
              <div className={`grid gap-6 ${paper.secondaryFigurePath ? 'lg:grid-cols-2' : 'grid-cols-1'}`}>
                <figure className="rounded-stone border border-ionic bg-obsidian/90 p-4">
                  <img
                    src={paper.figurePath}
                    alt={paper.figureCaption}
                    className="w-full max-h-[340px] object-contain mx-auto"
                  />
                  <figcaption className="mt-3 border-t border-ionic pt-2.5 font-mono text-[11px] text-muted leading-relaxed">
                    {paper.figureCaption}
                  </figcaption>
                </figure>

                {paper.secondaryFigurePath && (
                  <figure className="rounded-stone border border-ionic bg-obsidian/90 p-4">
                    <img
                      src={paper.secondaryFigurePath}
                      alt={paper.secondaryFigureCaption}
                      className="w-full max-h-[340px] object-contain mx-auto"
                    />
                    <figcaption className="mt-3 border-t border-ionic pt-2.5 font-mono text-[11px] text-muted leading-relaxed">
                      {paper.secondaryFigureCaption}
                    </figcaption>
                  </figure>
                )}
              </div>

              {/* Exact Spec + Reproduce CLI */}
              <div className="grid gap-5 lg:grid-cols-2">
                <CopyCodeBlock title={paper.codeSnippetTitle} code={paper.codeSnippet} icon="code" />
                <CopyCodeBlock title="Verify Locally (Open-Source PyPI)" code={paper.verifyCli} icon="terminal" />
              </div>

              {/* Honest Caveats */}
              <div className="rounded-stone border border-amber/35 bg-tint-amber p-4 sm:p-5">
                <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.1em] text-amber mb-2.5">
                  <AlertTriangle className="h-3.5 w-3.5" />
                  <span>Honest Caveats &amp; Scope Boundaries</span>
                </div>
                <ul className="space-y-1.5 text-xs sm:text-sm text-alabaster list-disc pl-5">
                  {paper.caveats.map((c) => (
                    <li key={c} className="leading-relaxed">
                      {c}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
};
