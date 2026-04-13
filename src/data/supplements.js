// ─── Supplement Database ─────────────────────────────────────────────────────
// Each compound: id, display name, dose, timing, category, why, goal triggers,
// optional answer modifiers, gradient colors for the results medallion.

export const SUPPLEMENTS = [
  // ── Foundational (always included) ────────────────────────────────────────
  {
    id: 'vitamin-d3-k2',
    name: 'Vitamin D3 + K2',
    dose: '5,000 IU / 100 mcg',
    timingKey: 'morning',
    timingLabel: 'Morning with food',
    category: 'foundational',
    categoryLabel: 'Foundational Health',
    why: 'Supports immune function, bone density, hormonal regulation, and mood — most people are deficient.',
    emoji: '☀️',
    gradient: ['#f59e0b', '#d97706'],
    goalTriggers: [],
    alwaysInclude: true,
    priority: 1,
  },
  {
    id: 'omega-3',
    name: 'Omega-3 (EPA + DHA)',
    dose: '2 g EPA + DHA',
    timingKey: 'morning',
    timingLabel: 'Morning with food',
    category: 'foundational',
    categoryLabel: 'Foundational Health',
    why: 'Supports cardiovascular health, reduces systemic inflammation, and protects cognitive function.',
    emoji: '🐟',
    gradient: ['#0ea5e9', '#0284c7'],
    goalTriggers: ['Longevity', 'Focus', 'Hormonal Support', 'Immune Support', 'Recovery'],
    alwaysInclude: true,
    priority: 2,
  },

  // ── Sleep ──────────────────────────────────────────────────────────────────
  {
    id: 'magnesium-glycinate',
    name: 'Magnesium Glycinate',
    dose: '400 mg',
    timingKey: 'before-bed',
    timingLabel: 'Before bed',
    category: 'sleep',
    categoryLabel: 'Sleep Support',
    why: 'Promotes deep muscular relaxation and improves sleep quality via GABA receptor activity. Also supports recovery.',
    emoji: '🌙',
    gradient: ['#4f46e5', '#7c3aed'],
    goalTriggers: ['Better Sleep', 'Stress Relief', 'Recovery', 'Muscle Growth'],
    alwaysInclude: false,
    priority: 10,
    answerBoosts: { sleep: ['hit-or-miss', 'struggling'] },
  },
  {
    id: 'ashwagandha',
    name: 'Ashwagandha (KSM-66®)',
    dose: '600 mg',
    timingKey: 'evening',
    timingLabel: 'Evening with food',
    category: 'stress',
    categoryLabel: 'Stress & Calm',
    why: 'Clinically shown to reduce serum cortisol by up to 27%, supporting both stress resilience and sleep quality.',
    emoji: '🌿',
    gradient: ['#059669', '#047857'],
    goalTriggers: ['Better Sleep', 'Stress Relief', 'Hormonal Support', 'Recovery', 'More Energy'],
    alwaysInclude: false,
    priority: 11,
    answerBoosts: { stress: ['high', 'very-high'], sleep: ['hit-or-miss', 'struggling'] },
  },
  {
    id: 'l-theanine',
    name: 'L-Theanine',
    dose: '200 mg',
    timingKey: 'before-bed',
    timingLabel: 'Before bed (or with caffeine AM)',
    category: 'sleep',
    categoryLabel: 'Sleep Support',
    why: 'Enhances calm alertness without sedation. Pairs with magnesium for sleep latency and with caffeine for clean focus.',
    emoji: '🍃',
    gradient: ['#6366f1', '#8b5cf6'],
    goalTriggers: ['Better Sleep', 'Stress Relief', 'Focus', 'More Energy'],
    alwaysInclude: false,
    priority: 12,
    answerBoosts: { caffeine: ['yes-daily'] },
  },
  {
    id: 'tart-cherry',
    name: 'Tart Cherry Extract',
    dose: '480 mg',
    timingKey: 'before-bed',
    timingLabel: 'Before bed',
    category: 'sleep',
    categoryLabel: 'Sleep Support',
    why: 'A natural source of melatonin precursors. Supports sleep duration and reduces exercise-induced inflammation.',
    emoji: '🍒',
    gradient: ['#e11d48', '#be185d'],
    goalTriggers: ['Better Sleep', 'Recovery', 'Muscle Growth'],
    alwaysInclude: false,
    priority: 25,
    answerBoosts: { sleep: ['struggling'], training: ['daily', '3-5x'] },
  },

  // ── Stress / Mood ──────────────────────────────────────────────────────────
  {
    id: 'rhodiola',
    name: 'Rhodiola Rosea',
    dose: '200 mg (3% rosavins)',
    timingKey: 'morning',
    timingLabel: 'Morning, away from food',
    category: 'stress',
    categoryLabel: 'Stress & Calm',
    why: 'An adaptogen that improves stress tolerance, reduces mental fatigue, and supports sustained energy without stimulation.',
    emoji: '🌸',
    gradient: ['#db2777', '#9d174d'],
    goalTriggers: ['Stress Relief', 'More Energy', 'Focus', 'Recovery'],
    alwaysInclude: false,
    priority: 14,
    answerBoosts: { stress: ['high', 'very-high'] },
  },
  {
    id: 'phosphatidylserine',
    name: 'Phosphatidylserine',
    dose: '100 mg',
    timingKey: 'evening',
    timingLabel: 'Evening with dinner',
    category: 'stress',
    categoryLabel: 'Stress & Calm',
    why: 'Supports cortisol regulation and cognitive recovery from daily stress. Well-studied for late-day mental fatigue.',
    emoji: '🧘',
    gradient: ['#0d9488', '#0f766e'],
    goalTriggers: ['Stress Relief', 'Better Sleep', 'Focus', 'Recovery'],
    alwaysInclude: false,
    priority: 22,
    answerBoosts: { stress: ['high', 'very-high'] },
  },

  // ── Focus / Cognition ──────────────────────────────────────────────────────
  {
    id: 'lions-mane',
    name: "Lion's Mane Mushroom",
    dose: '1,000 mg',
    timingKey: 'morning',
    timingLabel: 'Morning with food',
    category: 'focus',
    categoryLabel: 'Focus & Cognition',
    why: "Stimulates Nerve Growth Factor (NGF) production, supporting neuroplasticity, memory, and long-term brain health.",
    emoji: '🧠',
    gradient: ['#d97706', '#b45309'],
    goalTriggers: ['Focus', 'Longevity', 'More Energy'],
    alwaysInclude: false,
    priority: 13,
    answerBoosts: { priority: ['mental-clarity'] },
  },
  {
    id: 'alpha-gpc',
    name: 'Alpha-GPC',
    dose: '300 mg',
    timingKey: 'morning',
    timingLabel: 'Morning',
    category: 'focus',
    categoryLabel: 'Focus & Cognition',
    why: 'The most bioavailable form of choline. Crosses the blood-brain barrier to fuel acetylcholine, supporting sharp focus and recall.',
    emoji: '⚡',
    gradient: ['#f59e0b', '#d97706'],
    goalTriggers: ['Focus', 'Muscle Growth', 'Recovery'],
    alwaysInclude: false,
    priority: 15,
    answerBoosts: { priority: ['mental-clarity', 'performance'] },
  },
  {
    id: 'bacopa',
    name: 'Bacopa Monnieri',
    dose: '300 mg (55% bacosides)',
    timingKey: 'morning',
    timingLabel: 'Morning with fat',
    category: 'focus',
    categoryLabel: 'Focus & Cognition',
    why: 'An Ayurvedic adaptogen with strong evidence for improving memory consolidation and information retention over time.',
    emoji: '📚',
    gradient: ['#7c3aed', '#5b21b6'],
    goalTriggers: ['Focus', 'Longevity', 'Stress Relief'],
    alwaysInclude: false,
    priority: 21,
    answerBoosts: { priority: ['mental-clarity', 'longevity'] },
  },

  // ── Energy ────────────────────────────────────────────────────────────────
  {
    id: 'b-complex',
    name: 'B-Complex (Methylated)',
    dose: '1 capsule',
    timingKey: 'morning',
    timingLabel: 'Morning with food',
    category: 'energy',
    categoryLabel: 'Energy & Vitality',
    why: 'Provides methyl-folate and methyl-B12 for mitochondrial energy production, mood regulation, and cellular metabolism.',
    emoji: '⚡',
    gradient: ['#0891b2', '#0e7490'],
    goalTriggers: ['More Energy', 'Focus', 'Hormonal Support', 'Immune Support'],
    alwaysInclude: false,
    priority: 16,
  },
  {
    id: 'coq10',
    name: 'CoQ10 (Ubiquinol)',
    dose: '200 mg',
    timingKey: 'morning',
    timingLabel: 'Morning with fat',
    category: 'energy',
    categoryLabel: 'Energy & Vitality',
    why: 'Powers mitochondrial ATP production. The ubiquinol form is 8x more bioavailable and supports cardiovascular health.',
    emoji: '🔋',
    gradient: ['#ea580c', '#c2410c'],
    goalTriggers: ['More Energy', 'Longevity', 'Recovery', 'Hormonal Support'],
    alwaysInclude: false,
    priority: 20,
    answerBoosts: { priority: ['performance', 'longevity'] },
  },

  // ── Performance / Recovery ────────────────────────────────────────────────
  {
    id: 'creatine',
    name: 'Creatine Monohydrate',
    dose: '5 g',
    timingKey: 'morning',
    timingLabel: 'Morning (post-workout or with food)',
    category: 'performance',
    categoryLabel: 'Performance & Recovery',
    why: 'The most researched ergogenic aid. Increases intramuscular phosphocreatine, supporting power output, muscle growth, and cognitive function.',
    emoji: '💪',
    gradient: ['#dc2626', '#b91c1c'],
    goalTriggers: ['Muscle Growth', 'Recovery', 'More Energy', 'Focus'],
    alwaysInclude: false,
    priority: 9,
    answerBoosts: { training: ['daily', '3-5x'] },
  },
  {
    id: 'bpc-157',
    name: 'BPC-157',
    dose: '250 mcg',
    timingKey: 'morning',
    timingLabel: 'Morning, fasted',
    category: 'performance',
    categoryLabel: 'Performance & Recovery',
    why: 'A body-protective compound shown to accelerate tendon, ligament, and muscle repair while supporting gut lining integrity.',
    emoji: '🔧',
    gradient: ['#c026d3', '#a21caf'],
    goalTriggers: ['Recovery', 'Muscle Growth', 'Gut Health'],
    alwaysInclude: false,
    priority: 18,
    answerBoosts: { training: ['daily', '3-5x'] },
  },

  // ── Longevity ─────────────────────────────────────────────────────────────
  {
    id: 'nmn',
    name: 'NMN (Nicotinamide Mononucleotide)',
    dose: '500 mg',
    timingKey: 'morning',
    timingLabel: 'Morning, fasted',
    category: 'longevity',
    categoryLabel: 'Healthy Aging',
    why: 'A direct NAD+ precursor that supports mitochondrial function, DNA repair, and cellular energy metabolism — all of which decline with age.',
    emoji: '🔬',
    gradient: ['#059669', '#047857'],
    goalTriggers: ['Longevity', 'More Energy', 'Recovery'],
    alwaysInclude: false,
    priority: 17,
    answerBoosts: { priority: ['longevity'] },
  },
  {
    id: 'resveratrol',
    name: 'Resveratrol (trans-)',
    dose: '500 mg',
    timingKey: 'morning',
    timingLabel: 'Morning with fat',
    category: 'longevity',
    categoryLabel: 'Healthy Aging',
    why: 'Activates sirtuins (longevity proteins) and supports cardiovascular health, inflammation control, and metabolic function.',
    emoji: '🍷',
    gradient: ['#7c3aed', '#6d28d9'],
    goalTriggers: ['Longevity', 'Hormonal Support', 'Fat Loss'],
    alwaysInclude: false,
    priority: 23,
    answerBoosts: { priority: ['longevity'] },
  },
  {
    id: 'spermidine',
    name: 'Spermidine',
    dose: '1.2 mg',
    timingKey: 'morning',
    timingLabel: 'Morning with food',
    category: 'longevity',
    categoryLabel: 'Healthy Aging',
    why: 'Triggers autophagy — the cellular cleanup process. Associated with reduced all-cause mortality in epidemiological studies.',
    emoji: '♾️',
    gradient: ['#0f766e', '#115e59'],
    goalTriggers: ['Longevity'],
    alwaysInclude: false,
    priority: 26,
    answerBoosts: { priority: ['longevity'] },
  },

  // ── Hormonal ──────────────────────────────────────────────────────────────
  {
    id: 'tongkat-ali',
    name: 'Tongkat Ali (LJ100®)',
    dose: '400 mg',
    timingKey: 'morning',
    timingLabel: 'Morning',
    category: 'hormonal',
    categoryLabel: 'Hormonal Support',
    why: 'Clinically shown to support free testosterone levels, improve libido, and enhance physical performance and mood.',
    emoji: '⚖️',
    gradient: ['#b45309', '#92400e'],
    goalTriggers: ['Libido', 'Hormonal Support', 'Muscle Growth', 'More Energy'],
    alwaysInclude: false,
    priority: 19,
    answerBoosts: { priority: ['performance'] },
  },
  {
    id: 'zinc',
    name: 'Zinc (Bisglycinate)',
    dose: '30 mg',
    timingKey: 'evening',
    timingLabel: 'Evening (away from calcium)',
    category: 'hormonal',
    categoryLabel: 'Hormonal Support',
    why: 'Essential for testosterone synthesis, immune function, and thyroid health. Highly bioavailable bisglycinate form.',
    emoji: '🔩',
    gradient: ['#4b5563', '#374151'],
    goalTriggers: ['Hormonal Support', 'Libido', 'Muscle Growth', 'Immune Support'],
    alwaysInclude: false,
    priority: 20,
  },
  {
    id: 'shilajit',
    name: 'Shilajit (PrimaVie®)',
    dose: '250 mg',
    timingKey: 'morning',
    timingLabel: 'Morning',
    category: 'hormonal',
    categoryLabel: 'Hormonal Support',
    why: 'A fulvic acid-rich compound that supports mitochondrial function, testosterone production, and energy metabolism.',
    emoji: '🏔️',
    gradient: ['#92400e', '#78350f'],
    goalTriggers: ['Libido', 'Hormonal Support', 'More Energy', 'Longevity'],
    alwaysInclude: false,
    priority: 24,
  },
]

// ─── Category Metadata ────────────────────────────────────────────────────────

export const CATEGORIES = {
  foundational: { label: 'Foundational Health', order: 0 },
  sleep:        { label: 'Sleep Support',        order: 1 },
  stress:       { label: 'Stress & Calm',         order: 2 },
  focus:        { label: 'Focus & Cognition',     order: 3 },
  energy:       { label: 'Energy & Vitality',     order: 4 },
  performance:  { label: 'Performance & Recovery', order: 5 },
  longevity:    { label: 'Healthy Aging',         order: 6 },
  hormonal:     { label: 'Hormonal Support',      order: 7 },
}

export const TIMING_ORDER = ['morning', 'midday', 'evening', 'before-bed']
export const TIMING_LABELS = {
  morning:    'Morning',
  midday:     'Midday',
  evening:    'Evening',
  'before-bed': 'Before Bed',
}

// ─── Recommendation Engine ────────────────────────────────────────────────────

// Stack size caps by intensity preference
const INTENSITY_CAPS = {
  minimal:       { maxNonFoundational: 1 },  // 2–3 total
  balanced:      { maxNonFoundational: 3 },  // 4–5 total
  comprehensive: { maxNonFoundational: 5 },  // 6–7 total
}

export function buildStack(goals = [], answers = {}) {
  const goalSet = new Set(goals)

  const scored = SUPPLEMENTS.map((s) => {
    if (s.alwaysInclude) return { ...s, score: 1000 }

    // Base: count matching goal triggers
    const matchCount = s.goalTriggers.filter((g) => goalSet.has(g)).length
    let score = matchCount * 10

    // Answer boosts
    if (s.answerBoosts) {
      for (const [key, values] of Object.entries(s.answerBoosts)) {
        if (values.includes(answers[key])) {
          score += 5
        }
      }
    }

    // Longevity goal always bumps longevity category
    if (goalSet.has('Longevity') && s.category === 'longevity') score += 3
    // High stress → extra stress bump
    if ((answers.stress === 'high' || answers.stress === 'very-high') && s.category === 'stress') score += 3
    // Active training → extra performance bump
    if ((answers.training === 'daily' || answers.training === '3-5x') && s.category === 'performance') score += 3
    // Poor sleep → extra sleep bump
    if ((answers.sleep === 'hit-or-miss' || answers.sleep === 'struggling') && s.category === 'sleep') score += 3

    return { ...s, score }
  })

  // Always include foundational, then pick highest-scoring non-foundational up to cap
  const foundational = scored.filter((s) => s.alwaysInclude)
  const rest = scored
    .filter((s) => !s.alwaysInclude && s.score > 0)
    .sort((a, b) => b.score - a.score || a.priority - b.priority)

  const caps = INTENSITY_CAPS[answers.intensity] || INTENSITY_CAPS.balanced
  const MAX_NON_FOUNDATIONAL = caps.maxNonFoundational

  const selected = [...foundational, ...rest.slice(0, MAX_NON_FOUNDATIONAL)]

  // Sort by category order then priority for display
  selected.sort((a, b) => {
    const catOrder = (CATEGORIES[a.category]?.order ?? 9) - (CATEGORIES[b.category]?.order ?? 9)
    if (catOrder !== 0) return catOrder
    return a.priority - b.priority
  })

  return selected
}

// ─── Summary Generator ────────────────────────────────────────────────────────

export function buildSummary(goals = [], answers = {}) {
  const goalSet = new Set(goals)
  const hasSleep = goalSet.has('Better Sleep')
  const hasStress = goalSet.has('Stress Relief')
  const hasFocus = goalSet.has('Focus')
  const hasEnergy = goalSet.has('More Energy')
  const hasMuscle = goalSet.has('Muscle Growth') || goalSet.has('Recovery')
  const hasLongevity = goalSet.has('Longevity')
  const hasHormonal = goalSet.has('Libido') || goalSet.has('Hormonal Support')

  if (hasMuscle && hasFocus) return 'Your protocol is optimized for training performance and mental clarity — built for peak output.'
  if (hasSleep && hasStress) return 'Your protocol prioritizes restorative sleep and stress resilience — the foundation of everything else.'
  if (hasFocus && hasEnergy) return 'Your protocol is focused on sustained cognitive clarity and clean energy throughout the day.'
  if (hasLongevity && hasMuscle) return 'Your protocol blends performance support with healthy aging compounds for long-term vitality.'
  if (hasLongevity) return 'Your protocol is built around cellular health, longevity science, and sustained vitality over time.'
  if (hasMuscle) return 'Your protocol supports training adaptations, faster recovery, and muscle growth.'
  if (hasSleep) return 'Your protocol is anchored in sleep quality and recovery — the most underrated performance driver.'
  if (hasHormonal) return 'Your protocol supports hormonal balance, vitality, and long-term metabolic health.'
  if (hasStress) return 'Your protocol is designed to support a resilient stress response and sustained calm energy.'
  return 'Your protocol is personalized around your goals — evidence-based compounds, tailored to you.'
}
