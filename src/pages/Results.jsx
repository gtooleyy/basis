import { useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import { useGoals } from '../context/GoalContext'
import { buildStack, buildSummary, CATEGORIES, TIMING_LABELS, TIMING_ORDER } from '../data/supplements'
import { IconArrow, IconCheck, IconClock, IconRefresh, IconDownload, IconSliders } from '../components/Icons'

// ─── Design tokens ────────────────────────────────────────────────────────────

const C = {
  bg:       '#0d0e10',
  card:     '#161719',
  card2:    '#1c1e21',
  border:   'rgba(255,255,255,0.07)',
  border2:  'rgba(255,255,255,0.13)',
  accent:   'rgba(74,222,128,0.10)',
  accentBd: 'rgba(74,222,128,0.28)',
}

// ─── Supplement Card ──────────────────────────────────────────────────────────

function SupplementCard({ item }) {
  return (
    <div
      className="flex items-start gap-4 rounded-2xl p-5 transition-all duration-200"
      style={{ background: C.card2, border: `1px solid ${C.border}` }}
    >
      <div
        className="w-11 h-11 rounded-xl flex items-center justify-center text-lg shrink-0 mt-0.5"
        style={{ background: C.card, border: `1px solid ${C.border}` }}
      >
        {item.emoji}
      </div>

      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between gap-3 mb-1">
          <h3 className="font-semibold text-zinc-100 text-[15px] leading-snug">{item.name}</h3>
          <span
            className="shrink-0 text-xs font-semibold px-2.5 py-1 rounded-lg whitespace-nowrap"
            style={{ background: C.card, color: '#a1a1aa', border: `1px solid ${C.border}` }}
          >
            {item.dose}
          </span>
        </div>

        <p className="text-[10.5px] font-bold tracking-[0.1em] uppercase text-zinc-600 mb-2">
          {item.categoryLabel}
        </p>

        <p className="text-zinc-400 text-sm leading-relaxed mb-2.5">{item.why}</p>

        <div className="flex items-center gap-1.5 text-xs text-zinc-600 font-medium">
          <IconClock />
          {item.timingLabel}
        </div>
      </div>
    </div>
  )
}

// ─── Stack Group ──────────────────────────────────────────────────────────────

function StackGroup({ category, items }) {
  const meta = CATEGORIES[category]
  return (
    <div className="mb-8">
      <div className="flex items-center gap-2.5 mb-3 pb-2.5" style={{ borderBottom: `1px solid ${C.border}` }}>
        <h3 className="text-[11px] font-bold text-zinc-600 tracking-[0.14em] uppercase">
          {meta?.label ?? category}
        </h3>
        <span className="text-[11px] text-zinc-700 font-medium">
          {items.length} compound{items.length > 1 ? 's' : ''}
        </span>
      </div>
      <div className="flex flex-col gap-3">
        {items.map((item) => (
          <SupplementCard key={item.id} item={item} />
        ))}
      </div>
    </div>
  )
}

// ─── Daily Timeline ───────────────────────────────────────────────────────────

const TIMING_EMOJIS = {
  morning:      '🌅',
  midday:       '☀️',
  evening:      '🌆',
  'before-bed': '🌙',
}

function DailyTimeline({ stack }) {
  const byTiming = useMemo(() => {
    const map = {}
    for (const item of stack) {
      if (!map[item.timingKey]) map[item.timingKey] = []
      map[item.timingKey].push(item)
    }
    return map
  }, [stack])

  const activePeriods = TIMING_ORDER.filter((t) => byTiming[t]?.length > 0)

  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
      {activePeriods.map((timing) => {
        const items = byTiming[timing] || []
        return (
          <div
            key={timing}
            className="rounded-2xl p-4"
            style={{ background: C.card2, border: `1px solid ${C.border}` }}
          >
            <div className="flex items-center gap-2 mb-3 pb-2.5" style={{ borderBottom: `1px solid ${C.border}` }}>
              <span className="text-base">{TIMING_EMOJIS[timing]}</span>
              <div>
                <p className="font-semibold text-zinc-200 text-sm">{TIMING_LABELS[timing]}</p>
                <p className="text-[10.5px] text-zinc-600 font-medium">
                  {items.length} item{items.length > 1 ? 's' : ''}
                </p>
              </div>
            </div>

            <div className="flex flex-col gap-2">
              {items.map((item) => (
                <div key={item.id} className="flex items-center gap-2">
                  <span className="text-sm leading-none">{item.emoji}</span>
                  <span className="text-xs text-zinc-400 font-medium truncate">{item.name}</span>
                </div>
              ))}
            </div>
          </div>
        )
      })}
    </div>
  )
}

// ─── Trust Blurb ─────────────────────────────────────────────────────────────

function TrustBlurb() {
  return (
    <div
      className="rounded-2xl p-6 sm:p-8"
      style={{ background: C.card, border: `1px solid ${C.border}` }}
    >
      <div className="flex items-start gap-4">
        <div
          className="w-10 h-10 rounded-xl flex items-center justify-center text-zinc-500 shrink-0"
          style={{ background: C.card2, border: `1px solid ${C.border}` }}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
          </svg>
        </div>
        <div>
          <h3 className="font-semibold text-zinc-100 text-[15px] mb-2">How this protocol was built</h3>
          <p className="text-zinc-500 text-sm leading-relaxed mb-3">
            Assembled from your stated goals, lifestyle inputs, and compounds with meaningful peer-reviewed evidence. Each recommendation reflects research around your priority areas — not generic best-seller lists.
          </p>
          <p className="text-zinc-700 text-xs leading-relaxed">
            Not evaluated by the FDA. Not medical advice. Always consult your healthcare provider before starting any new supplement regimen.
          </p>
        </div>
      </div>
    </div>
  )
}

// ─── CTA Row ─────────────────────────────────────────────────────────────────

function CTARow({ onAdjust, onStartOver }) {
  return (
    <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
      <button
        onClick={onAdjust}
        className="inline-flex items-center justify-center gap-2 text-zinc-900 font-semibold px-6 py-3.5 rounded-xl transition-all text-sm shadow-sm"
        style={{ background: '#e8e5e2' }}
        onMouseEnter={e => e.currentTarget.style.background = '#ffffff'}
        onMouseLeave={e => e.currentTarget.style.background = '#e8e5e2'}
      >
        <IconSliders /> Adjust My Stack
      </button>
      <button
        onClick={() => {}}
        className="inline-flex items-center justify-center gap-2 text-zinc-300 font-semibold px-6 py-3.5 rounded-xl transition-all text-sm"
        style={{ background: C.card2, border: `1px solid ${C.border2}` }}
      >
        <IconDownload /> Save My Protocol
      </button>
      <button
        onClick={onStartOver}
        className="inline-flex items-center justify-center gap-2 text-zinc-600 hover:text-zinc-300 font-medium px-4 py-3.5 rounded-xl transition-all text-sm"
      >
        <IconRefresh /> Start Over
      </button>
    </div>
  )
}

// ─── Section Divider ─────────────────────────────────────────────────────────

function SectionHeader({ title, count }) {
  return (
    <div className="flex items-center gap-3 mb-6">
      <h2 className="text-[15px] font-bold text-zinc-400 tracking-tight whitespace-nowrap">{title}</h2>
      {count !== undefined && (
        <span className="text-xs text-zinc-600 font-medium">{count}</span>
      )}
      <div className="h-px flex-1" style={{ background: C.border }} />
    </div>
  )
}

// ─── Intensity Label ─────────────────────────────────────────────────────────

const INTENSITY_LABELS = {
  minimal:       { label: 'Essential Protocol',       sub: '2–3 compounds' },
  balanced:      { label: 'Balanced Protocol',        sub: '4–5 compounds' },
  comprehensive: { label: 'Comprehensive Protocol',   sub: '6–7 compounds' },
}

// ─── Results Page ─────────────────────────────────────────────────────────────

export default function Results() {
  const navigate = useNavigate()
  const { goals, answers, reset } = useGoals()

  const stack  = useMemo(() => buildStack(goals, answers),  [goals, answers])
  const summary = useMemo(() => buildSummary(goals, answers), [goals, answers])

  const groups = useMemo(() => {
    const map = {}
    for (const item of stack) {
      if (!map[item.category]) map[item.category] = []
      map[item.category].push(item)
    }
    return Object.entries(map).sort(([a], [b]) =>
      (CATEGORIES[a]?.order ?? 9) - (CATEGORIES[b]?.order ?? 9)
    )
  }, [stack])

  if (stack.length === 0) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-6 px-5 pt-20" style={{ background: C.bg }}>
        <p className="text-zinc-500 text-lg">No protocol found.</p>
        <button
          onClick={() => navigate('/build')}
          className="inline-flex items-center gap-2 text-zinc-900 font-semibold px-6 py-3 rounded-xl text-sm"
          style={{ background: '#e8e5e2' }}
        >
          Build My Stack <IconArrow />
        </button>
      </div>
    )
  }

  const handleStartOver = () => { reset(); navigate('/') }

  const displayGoals = goals.length > 0 ? goals : ['Your Personalized Goals']
  const intensityMeta = INTENSITY_LABELS[answers.intensity] || INTENSITY_LABELS.balanced

  const morningCount = stack.filter(s => s.timingKey === 'morning').length
  const nightCount   = stack.filter(s => s.timingKey === 'before-bed').length

  return (
    <div className="min-h-screen pb-24" style={{ background: C.bg }}>

      {/* ── Header ────────────────────────────────────────────────── */}
      <div
        className="pt-28 pb-14 px-5 sm:px-8 relative overflow-hidden"
        style={{ background: 'linear-gradient(160deg, #0d0e10 0%, #111318 100%)', borderBottom: `1px solid ${C.border}` }}
      >
        <div
          className="absolute top-0 right-0 w-[500px] h-[400px] pointer-events-none opacity-20"
          style={{ background: 'radial-gradient(ellipse at top right, rgba(52,211,153,0.25), transparent 65%)' }}
        />

        <div className="max-w-4xl mx-auto relative">
          <div
            className="inline-flex items-center gap-2 text-zinc-500 text-[11px] font-semibold tracking-[0.12em] uppercase px-3 py-1.5 rounded-full mb-6"
            style={{ background: C.card, border: `1px solid ${C.border}` }}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            {intensityMeta.label}
          </div>

          <h1
            className="animate-fade-up animation-fill-both text-3xl sm:text-4xl md:text-[2.7rem] font-bold text-white tracking-tight mb-3 leading-tight"
            style={{ animationDelay: '60ms' }}
          >
            Your Personalized Protocol
          </h1>

          <p
            className="animate-fade-up animation-fill-both text-zinc-500 text-base sm:text-lg leading-relaxed max-w-lg mb-7"
            style={{ animationDelay: '120ms' }}
          >
            {summary}
          </p>

          <div
            className="animate-fade-up animation-fill-both flex flex-wrap gap-2 mb-8"
            style={{ animationDelay: '180ms' }}
          >
            {displayGoals.map((g) => (
              <span
                key={g}
                className="inline-flex items-center gap-1.5 text-zinc-400 text-[12px] font-medium px-3 py-1.5 rounded-full"
                style={{ background: C.card, border: `1px solid ${C.border}` }}
              >
                <span className="text-emerald-400"><IconCheck size={11} /></span>
                {g}
              </span>
            ))}
          </div>

          <div
            className="animate-fade-up animation-fill-both flex items-center gap-8 flex-wrap"
            style={{ animationDelay: '240ms' }}
          >
            {[
              { value: stack.length,      label: 'Compounds' },
              { value: groups.length,     label: 'Categories' },
              { value: `${morningCount} AM · ${nightCount} PM`, label: 'Daily timing' },
            ].map((s) => (
              <div key={s.label}>
                <div className="text-xl font-bold text-white">{s.value}</div>
                <div className="text-[11px] text-zinc-600 font-medium tracking-wide mt-0.5">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Body ─────────────────────────────────────────────────── */}
      <div className="max-w-4xl mx-auto px-5 sm:px-8 pt-12">

        {/* Stack */}
        <section className="mb-14">
          <SectionHeader title="Your Stack" count={`${stack.length} compounds`} />
          {groups.map(([category, items]) => (
            <StackGroup key={category} category={category} items={items} />
          ))}
        </section>

        {/* Daily schedule */}
        <section className="mb-14">
          <SectionHeader title="Daily Schedule" />
          <DailyTimeline stack={stack} />
        </section>

        {/* Trust */}
        <section className="mb-14">
          <TrustBlurb />
        </section>

        {/* CTA */}
        <section>
          <SectionHeader title="What's next?" />
          <CTARow onAdjust={() => navigate('/build')} onStartOver={handleStartOver} />
        </section>

      </div>
    </div>
  )
}
