export type RouteId = '/' | '/research' | '/engineering' | '/studio' | '/mission';

export const LAB_CONTACT = {
  email: 'RHex@vitruvianlabs.net',
  domain: 'vitruvianlabs.net',
  githubOrg: 'https://github.com/RHexarn',
  founder: 'Roy-Helge Sæternes Olsen',
};

export interface PublishedPaper {
  id: string;
  tag: string;
  badgeTone: 'verdigris' | 'aegean' | 'electrum';
  title: string;
  subtitle: string;
  date: string;
  doiUrl: string;
  doiLabel: string;
  githubUrl: string;
  secondaryGithubUrl?: string;
  secondaryGithubLabel?: string;
  summary: string;
  headlineMetrics: { label: string; value: string; note: string }[];
  figurePath: string;
  figureCaption: string;
  secondaryFigurePath?: string;
  secondaryFigureCaption?: string;
  codeSnippetTitle: string;
  codeSnippet: string;
  verifyCli: string;
  caveats: string[];
}

/**
 * STRICT PUBLIC DISCLOSURE GATE:
 * Only papers archived on Zenodo (DOI) and/or published on GitHub (RHexarn/*)
 * are listed here. Unpublished internal R&D remains off-site.
 */
export const PUBLISHED_PAPERS: PublishedPaper[] = [
  {
    id: 'c1-bb56-d7',
    tag: 'PAPER I · QUANTUM ERROR CORRECTION · ZENODO + GITHUB',
    badgeTone: 'verdigris',
    title: 'Breaking Self-Duality: C1 [[56, 8, 7]] Parallel Magic-State Escape',
    subtitle:
      'Dropping the H_X = H_Z mirror constraint on Z_4 × Z_7 lifts Bivariate Bicycle code distance from 6 to 7 with zero extra qubits, zero extra circuit depth, and 3.99×–6.21× lower magic-state infidelity.',
    date: 'December 2026',
    doiUrl: 'https://doi.org/10.5281/zenodo.25551410',
    doiLabel: '10.5281/zenodo.25551410',
    githubUrl: 'https://github.com/RHexarn/Vitruvian-paper1',
    summary:
      'Prompted by Yale’s self-dual [[56, 8, 6]] magic-state escape construction (arXiv:2612.17257), Vitruvian’s verification swarm asked whether self-duality was a physical necessity or merely algebraic convenience. Eight integer pairs define C1 [[56, 8, 7]]—preserving the exact 56 data qubits, 8 logical magic states, depth-8 commuting schedule, rank-24 Steane switch, and ~10.9% acceptance rate while breaking the halfway-line tie on weight-3 errors.',
    headlineMetrics: [
      {
        label: 'Verification Shots',
        value: '300M',
        note: '100M noisy H2H + 200M zero-shared-code clean-room',
      },
      {
        label: 'Clean-Room Block LER',
        value: '5.92× lower',
        note: '13 vs 77 blocks · exact Fisher p = 3.18e-12',
      },
      {
        label: 'Terminal fnz Failures',
        value: '0 / 273,180',
        note: 'vs 7 / 182,475 for Yale d=6 · p = 0.00165',
      },
      {
        label: 'Trapping-Cliff Discovery',
        value: '60.1×',
        note: 'Z-basis LER drop via damped ms=0.625 BP+OSD',
      },
    ],
    figurePath: '/assets/research/paper1_pareto_frontier.png',
    figureCaption:
      'Fig. 1 — Spacetime vs. magic-state infidelity frontier comparing C1 [[56, 8, 7]] against self-dual [[56, 8, 6]] under uniform p = 1e-3 circuit-level depolarizing noise.',
    secondaryFigurePath: '/assets/research/paper1_trapping_cliff.png',
    secondaryFigureCaption:
      'Fig. 3 — Clean-room 200M-shot trapping-set cliff: undamped BP (ms = 0.0) stalls on C1’s Z-check hyperedges; damped ms = 0.625 + exact low-weight fallback unlocks the 5.92×–6.21× win.',
    codeSnippetTitle: 'C1 [[56, 8, 7]] Complete Specification (Z_4 × Z_7)',
    codeSnippet: `# H_X = [A | B],  H_Z = [B^T | A^T]  on Z_4 x Z_7 (56 data qubits, 8 logical |T>)
A = [(0, 0), (0, 4), (1, 5), (1, 3)]
B = [(0, 0), (0, 6), (3, 6), (3, 2)]

# Depth-8 commuting syndrome-extraction schedule (sched[19]):
# tXL = [0, 7, 3, 4],  tXR = [2, 1, 5, 6]
# tZL = [5, 6, 1, 2],  tZR = [7, 0, 4, 3]`,
    verifyCli: `git clone https://github.com/RHexarn/Vitruvian-paper1.git
cd Vitruvian-paper1 && pip install -r requirements.txt
python verify_c1_bb56_d7.py --mode algebraic
python verify_c1_bb56_d7.py --mode trapping_cliff --shots 500000`,
    caveats: [
      'Open-syn == 0 mid-circuit postselection is strictly essential; without it, both codes sit at ~3.6%–4.8% block LER.',
      'Realistic Stage-A spacetime (ST_A = 700) assumes an independent cultivation bank feeding 8 accepted Steane blocks via reconfigurable shuttling (neutral atoms or trapped ions).',
      'On the 100M-shot 100%-noisy track, block-bootstrap 95% CI for end-to-end T_realA ([3.85e-7, 1.14e-6]) slightly overlaps Yale’s published 8.97e-7 due to the shared d_switch = 3 floor, while identical-harness H2H is 3.99×–5.40× lower.',
    ],
  },
  {
    id: 'simplex-barrier-pcc',
    tag: 'PAPER II · FORMAL SAFETY KERNEL · ZENODO + GITHUB + CTF',
    badgeTone: 'aegean',
    title: 'SimplexBarrier-PCC (v6.1): Proof-Carrying Hybrid Runtime Safety Micro-Kernel',
    subtitle:
      'Pure ISO C99 micro-kernel (0 malloc, 0 floats, 0 hot-path divisions) unifying discrete agent capability gates with multi-CBF Q32.32 continuous robot safety and live Linux openat2(2) TOCTOU protection.',
    date: 'December 2026',
    doiUrl: 'https://doi.org/10.5281/zenodo.25604435',
    doiLabel: '10.5281/zenodo.25604435',
    githubUrl: 'https://github.com/RHexarn/SimplexBarrier-PCC',
    secondaryGithubUrl: 'https://github.com/RHexarn/SimplexBarrier-Challenge',
    secondaryGithubLabel: '8-Flag Break-the-Shield CTF',
    summary:
      'Autonomous AI agents and physical robots fail at the boundary between discrete tool calls (symlinks, ledger budgets, privilege escalation) and continuous physical control (actuator saturation, sensor replay, barrier violations). SimplexBarrier-PCC enforces both inside one deterministic ISO C99 micro-kernel backed by machine-checked Lean 4 theorems, Z3 SMT certificates, and a public adversarial CTF arena judged by an external ground-truth canary oracle.',
    headlineMetrics: [
      {
        label: 'Lean 4.37.1 Proofs',
        value: '22 / 22',
        note: 'Pure-Init theorems incl. canonicalizer soundness',
      },
      {
        label: 'Z3 SMT Certificates',
        value: '8 / 8',
        note: 'Multi-CBF (M≤4) + N-dim (N≤8) Farkas duals',
      },
      {
        label: 'ISO C99 Footprint',
        value: '0 malloc · 0 float',
        note: 'Q32.32 fixed-point floor-CBF & Dual-Clock Simplex',
      },
      {
        label: 'Public Adversarial CTF',
        value: '8 / 8 HELD',
        note: 'External canary oracle · live openat2(2) & TSan',
      },
    ],
    figurePath: '/assets/research/simplex_pareto_trajectory.png',
    figureCaption:
      'Fig. 1 — SimplexBarrier-PCC v6.1 unclamped causal fair-coverage safety audit comparing Dual-Clock Simplex fallback and multi-CBF invariance against adversarial proposals.',
    codeSnippetTitle: 'Architecture Guarantees (v6.1 Hardened)',
    codeSnippet: `Discrete Trust Boundary  : 3-way capability ACL · Galois canonicalizer · exact-slot lease · hash-chained audit ring
Continuous Safety Shield : Multi-CBF (M <= 4) Q32.32 floor-CBF · integer 1-step jump margin (Policy.d_jump_q)
OS Execution Airlock     : Live POSIX openat2(2) O_NOFOLLOW TOCTOU guard · pthread mutex · Hoeffding shift guard`,
    verifyCli: `git clone https://github.com/RHexarn/SimplexBarrier-PCC.git
git clone https://github.com/RHexarn/SimplexBarrier-Challenge.git
cd SimplexBarrier-Challenge && python run_cleanroom_gauntlet.py`,
    caveats: [
      'Continuous safety invariants hold within the certified actuator bounds, sensor-noise envelope, and 1-step jump margin encoded in Policy.d_jump_q.',
      'Distribution-free Hoeffding shift guards trigger safe fallback when runtime residuals exceed calibrated bounds; they detect model mismatch rather than repairing broken hardware.',
    ],
  },
];

export const BENCHMARK_RECEIPTS = [
  {
    benchmark: 'AIME 2024 + 2025 + 2026',
    score: '90 / 90',
    rate: '100.0%',
    detail: 'Wilson 95% CI [95.91%, 100.0%] · Closed-book, zero web search, zero weight training',
  },
  {
    benchmark: 'OlympiadBench STEM (100)',
    score: '87 / 100',
    rate: '87.0%',
    detail: '94.0% Maths (47/50) · 80.0% Physics (40/50) · Deterministic SymPy/unit equivalence',
  },
  {
    benchmark: 'Sealed Real-World Lockbox v4',
    score: '71 / 80',
    rate: '88.75%',
    detail: '28/28 STEM · 23/24 Adversarial Twins · 100% verified citations (68/68) under p2_truth',
  },
];

export interface StudioProduct {
  id: string;
  name: string;
  version: string;
  category: string;
  tagline: string;
  description: string;
  platforms: string[];
  highlights: string[];
  heroImage: string;
  secondaryImage?: string;
  secondaryCaption?: string;
  statusBadge: string;
  inquirySubject: string;
}

export const STUDIO_PRODUCTS: StudioProduct[] = [
  {
    id: 'lumasculpt',
    name: 'LumaSculpt',
    version: 'v1.0',
    category: 'OPTICS & 3D CREATOR TOOL · DESKTOP + BLENDER',
    tagline: 'Turn any image into a physically verified, 3D-printable refractive caustic lens.',
    description:
      'LumaSculpt solves the inverse refractive optics problem to sculpt clear resin, acrylic, or glass lenses that project crisp, upright caustic light images onto walls or screens—shipping both as a standalone Windows desktop app and a zero-dependency stock Blender 3.6 / 4.x add-on.',
    platforms: ['Windows Desktop App', 'Stock Blender 3.6 / 4.x Add-on', 'Watertight Binary STL'],
    highlights: [
      'Powered by Adaptive Spectral Transport + Zero-Foldover Convexity Guard',
      'Interactive 1.05M-ray & 4.19M-ray physical Snell-Fresnel verifier with RGB Cauchy chromatic dispersion',
      'Collimated sunlight & point-source LED/flashlight modes; Clear SLA Resin, PMMA, BK7 Glass, Polycarbonate presets',
      'Disk-level topological STL verification: 0 non-manifold edges, 0 winding errors, exact Euler V - E + F = 2',
    ],
    heroImage: '/assets/studio/lumasculpt_hero_grid.png',
    secondaryImage: '/assets/studio/lumasculpt_dispersion.png',
    secondaryCaption: 'Physical Snell-Fresnel caustic verification with Cauchy chromatic dispersion.',
    statusBadge: 'CREATOR RELEASE · V1.0',
    inquirySubject: 'LumaSculpt v1.0 Access / Store Inquiry',
  },
  {
    id: 'aegisdrape',
    name: 'AegisDrape',
    version: 'v1.0',
    category: '3D CLOTH & HAIR ENGINE · CPU-NATIVE + DAZ BRIDGE',
    tagline: 'Zero-explosion CPU cloth and hair draping—with zero OpenCL GPU driver crashes.',
    description:
      'AegisDrape is a fast C++17 CPU-native cloth and hair simulation engine paired with a Daz Studio 4.x OBJ-Morph Bridge and standalone cross-platform CLI. Built for 3D character artists who want crisp, non-rubbery folds without dForce explosions or vendor-locked GPU failures.',
    platforms: ['C++17 Core Library', 'Daz Studio 4.x Morph Bridge', 'Cross-Platform CLI'],
    highlights: [
      '~0.4–0.7s on mid-poly 3k–4k garments; ~3.7s on 10k-vertex dresses over 16.5k-vertex Genesis-scale colliders',
      'Mathematically guarded against dForce-style mesh explosions and rubbery stretch artifacts',
      '100% compatible with NVIDIA, AMD, CPU-only rigs, and Iray workflows—zero OpenCL dependencies',
      'Clean OBJ-morph round-trip pipeline designed for production character artists and studio pipelines',
    ],
    heroImage: '/assets/studio/aegisdrape_proof.png',
    statusBadge: 'CREATOR RELEASE · V1.0',
    inquirySubject: 'AegisDrape v1.0 Access / Store Inquiry',
  },
];
