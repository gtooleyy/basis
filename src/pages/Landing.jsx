import { useState, useRef, useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import { useGoals } from '../context/GoalContext'
import { IconArrow, IconCheck, IconChat, IconFlask, IconClipboard, IconShield, IconSpark, IconEye, IconClock } from '../components/Icons'

// ─── Design tokens ────────────────────────────────────────────────────────────

const C = {
  bg:      '#0d0e10',
  card:    '#161719',
  card2:   '#1c1e21',
  border:  'rgba(255,255,255,0.07)',
  border2: 'rgba(255,255,255,0.13)',
}

// ─── Data ────────────────────────────────────────────────────────────────────

const GOAL_CHIPS = [
  'Better Sleep', 'More Energy', 'Focus', 'Stress Relief',
  'Muscle Growth', 'Recovery', 'Longevity', 'Libido',
  'Hormonal Support', 'Fat Loss', 'Gut Health', 'Immune Support',
]

const STEPS = [
  { number: '01', title: 'Tell us your goals',        description: 'Describe what you want to improve — in plain English.' },
  { number: '02', title: 'We personalize your stack', description: 'Cross-referenced against peer-reviewed research, not trends.' },
  { number: '03', title: 'Review your protocol',      description: 'Evidence-based compounds with dosing, timing, and sourcing.' },
]

const TRUST_POINTS = [
  { title: 'Evidence-Based',    body: 'Every recommendation is grounded in peer-reviewed research — not trends, not marketing.' },
  { title: 'Truly Personalized', body: 'Built around your specific goals and context. Not a generic template.' },
  { title: 'Fully Transparent', body: 'We show you exactly why each supplement is included and what to expect.' },
]

const GOAL_CARDS = [
  { emoji: '🌙', title: 'Sleep',           description: 'Improve sleep quality and wake up genuinely rested.',              tags: ['Magnesium Glycinate', 'Ashwagandha', 'L-Theanine'] },
  { emoji: '🧠', title: 'Focus',           description: 'Sharpen mental clarity and support long-term brain health.',        tags: ["Lion's Mane", 'Alpha-GPC', 'Bacopa Monnieri'] },
  { emoji: '⚡', title: 'Energy',          description: 'Sustain clean energy throughout the day without crashes.',          tags: ['CoQ10', 'B-Complex', 'Rhodiola Rosea'] },
  { emoji: '💪', title: 'Performance',     description: 'Support training adaptations and accelerate recovery.',             tags: ['Creatine', 'BPC-157', 'Tart Cherry'] },
  { emoji: '🔬', title: 'Longevity',       description: 'Support cellular repair and sustained vitality over the long term.', tags: ['NMN', 'Resveratrol', 'Spermidine'] },
  { emoji: '⚖️', title: 'Hormonal Health', description: 'Balance hormones and improve overall vitality naturally.',          tags: ['Zinc', 'Tongkat Ali', 'Shilajit'] },
]

const SAMPLE_STACK = [
  { name: 'Magnesium Glycinate', dose: '400 mg', timing: 'Before bed',       why: 'Promotes muscular relaxation and improves sleep quality via GABA receptor activity.' },
  { name: 'Ashwagandha (KSM-66®)', dose: '600 mg', timing: 'Evening',        why: 'Clinically shown to reduce serum cortisol and support a healthy stress response.' },
  { name: 'L-Theanine',           dose: '200 mg', timing: '30 min before bed', why: 'Enhances calm alertness without sedation; improves sleep quality.' },
  { name: 'Phosphatidylserine',   dose: '100 mg', timing: 'With dinner',      why: 'Supports cortisol regulation and cognitive recovery from daily stress.' },
]

// ─── Hero ────────────────────────────────────────────────────────────────────

function Hero() {
  const navigate = useNavigate()
  const { setGoals } = useGoals()
  const [inputValue, setInputValue] = useState('')
  const [selectedChips, setSelectedChips] = useState([])
  const [focused, setFocused] = useState(false)
  const [shake, setShake] = useState(false)
  const inputRef = useRef(null)

  const handleChipClick = useCallback((chip) => {
    const next = selectedChips.includes(chip)
      ? selectedChips.filter((c) => c !== chip)
      : [...selectedChips, chip]
    setSelectedChips(next)
    setInputValue(next.length > 0 ? next.join(' + ') : '')
    setTimeout(() => inputRef.current?.focus(), 0)
  }, [selectedChips])

  const handleInputChange = (e) => {
    setInputValue(e.target.value)
    setSelectedChips([])
  }

  const handleSubmit = () => {
    if (!inputValue.trim() && selectedChips.length === 0) {
      setShake(true)
      setTimeout(() => setShake(false), 500)
      inputRef.current?.focus()
      return
    }
    const goalsToSave = selectedChips.length > 0
      ? selectedChips
      : inputValue.split(/[+,]/).map((g) => g.trim()).filter(Boolean)
    setGoals(goalsToSave)
    navigate('/build')
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSubmit()
    }
  }

  return (
    <section
      className="relative overflow-hidden pb-24 pt-32 px-5 sm:px-8"
      style={{ background: `radial-gradient(ellipse 80% 55% at 50% -5%, rgba(16,185,129,0.07) 0%, transparent 70%), ${C.bg}` }}
    >
      <div className="relative max-w-3xl mx-auto text-center">
        {/* Badge */}
        <div
          className="animate-fade-in animation-fill-both inline-flex items-center gap-2 text-zinc-500 text-xs font-medium px-3.5 py-1.5 rounded-full mb-8"
          style={{ background: C.card, border: `1px solid ${C.border}` }}
        >
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
          AI-Powered Personalization
        </div>

        {/* Headline */}
        <h1
          className="animate-fade-up animation-fill-both"
          style={{
            animationDelay: '80ms',
            fontSize: 'clamp(2.1rem, 5vw, 3.4rem)',
            fontWeight: 700,
            color: '#f4f4f5',
            lineHeight: 1.1,
            letterSpacing: '-0.03em',
            marginBottom: '1.25rem',
          }}
        >
          What would you like
          <br className="hidden sm:block" />
          <span style={{ color: '#34d399' }}> to improve today?</span>
        </h1>

        {/* Subheadline */}
        <p
          className="animate-fade-up animation-fill-both text-lg sm:text-xl leading-relaxed max-w-xl mx-auto mb-10"
          style={{ animationDelay: '160ms', color: '#71717a' }}
        >
          Describe your goals. We build a personalized supplement and peptide
          protocol — evidence-based, tailored entirely to you.
        </p>

        {/* Goal chips */}
        <div className="animate-fade-up animation-fill-both flex flex-wrap justify-center gap-2 mb-7" style={{ animationDelay: '240ms' }}>
          {GOAL_CHIPS.map((chip) => {
            const active = selectedChips.includes(chip)
            return (
              <button
                key={chip}
                onClick={() => handleChipClick(chip)}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-[13px] font-medium transition-all duration-150 cursor-pointer select-none"
                style={active ? {
                  background: 'rgba(74,222,128,0.12)',
                  border: '1px solid rgba(74,222,128,0.35)',
                  color: '#86efac',
                } : {
                  background: C.card2,
                  border: `1px solid ${C.border}`,
                  color: '#71717a',
                }}
              >
                {active && <span className="text-emerald-400 flex items-center"><IconCheck /></span>}
                {chip}
              </button>
            )
          })}
        </div>

        {/* Input card */}
        <div
          id="hero-input"
          className="animate-fade-up animation-fill-both relative rounded-2xl transition-all duration-200"
          style={{
            animationDelay: '320ms',
            background: C.card,
            border: focused
              ? '1px solid rgba(74,222,128,0.35)'
              : `1px solid ${C.border2}`,
            boxShadow: focused ? '0 0 0 3px rgba(74,222,128,0.08)' : undefined,
          }}
        >
          <textarea
            ref={inputRef}
            value={inputValue}
            onChange={handleInputChange}
            onKeyDown={handleKeyDown}
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
            rows={2}
            placeholder="Describe what you want to improve… e.g. better sleep, more energy, focus at work"
            className="w-full resize-none bg-transparent text-zinc-100 placeholder-zinc-600 text-base leading-relaxed px-5 pt-4 pb-2 rounded-2xl focus:outline-none font-medium"
          />
          <div className="flex items-center justify-between px-4 pb-3.5 pt-1.5">
            <p className="text-xs text-zinc-600">
              {selectedChips.length > 0
                ? `${selectedChips.length} goal${selectedChips.length > 1 ? 's' : ''} selected`
                : 'Type freely or click the chips above'}
            </p>
            <button
              onClick={handleSubmit}
              className="inline-flex items-center gap-2 active:scale-[0.97] text-zinc-900 text-sm font-semibold px-5 py-2.5 rounded-xl transition-all duration-150 shadow-sm whitespace-nowrap"
              style={{ background: '#e8e5e2' }}
              onMouseEnter={e => e.currentTarget.style.background = '#ffffff'}
              onMouseLeave={e => e.currentTarget.style.background = '#e8e5e2'}
            >
              Build My Stack
              <IconArrow />
            </button>
          </div>
        </div>

        {/* Social proof */}
        <div
          className="animate-fade-up animation-fill-both mt-9 flex items-center justify-center gap-4 text-sm flex-wrap"
          style={{ animationDelay: '420ms', color: '#52525b' }}
        >
          <div className="flex -space-x-2">
            {['bg-emerald-500', 'bg-violet-500', 'bg-amber-500', 'bg-sky-500', 'bg-rose-500'].map((c, i) => (
              <div key={i} className={`w-7 h-7 rounded-full border-2 ${c}`} style={{ borderColor: C.bg }} />
            ))}
          </div>
          <span><span className="text-zinc-400 font-medium">12,400+</span> people building personalized protocols</span>
        </div>
      </div>
    </section>
  )
}

// ─── How It Works ─────────────────────────────────────────────────────────────

function HowItWorks() {
  const ICONS = [<IconChat key="c" />, <IconFlask key="f" />, <IconClipboard key="cl" />]
  return (
    <section id="how-it-works" className="py-24 px-5 sm:px-8" style={{ background: C.card, borderTop: `1px solid ${C.border}` }}>
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-emerald-500 text-xs font-bold tracking-[0.14em] uppercase mb-3">Simple process</p>
          <h2 className="text-3xl sm:text-4xl font-bold text-zinc-100 tracking-tight">How Basis works</h2>
        </div>
        <div className="grid sm:grid-cols-3 gap-8 relative">
          <div className="hidden sm:block absolute top-[38px] left-[calc(16.66%+20px)] right-[calc(16.66%+20px)] h-px" style={{ background: C.border }} />
          {STEPS.map((step, i) => (
            <div key={step.number} className="relative flex flex-col items-center text-center sm:items-start sm:text-left">
              <div
                className="relative z-10 w-12 h-12 rounded-full flex items-center justify-center mb-5 text-zinc-300"
                style={{ background: C.card2, border: `1px solid ${C.border2}` }}
              >
                {ICONS[i]}
              </div>
              <div className="text-[11px] font-extrabold text-emerald-500 tracking-[0.16em] uppercase mb-2">Step {step.number}</div>
              <h3 className="font-semibold text-zinc-100 text-[17px] mb-2">{step.title}</h3>
              <p className="text-zinc-500 text-sm leading-relaxed">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ─── Trust Section ────────────────────────────────────────────────────────────

function TrustSection() {
  const ICONS = [<IconShield key="s" />, <IconSpark key="sp" />, <IconEye key="e" />]
  return (
    <section className="py-24 px-5 sm:px-8" style={{ background: C.bg, borderTop: `1px solid ${C.border}` }}>
      <div className="max-w-5xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div>
            <p className="text-emerald-500 text-xs font-bold tracking-[0.14em] uppercase mb-4">Our philosophy</p>
            <h2 className="text-3xl sm:text-4xl font-bold text-zinc-100 tracking-tight mb-5 leading-[1.2]">
              Personalized. <span className="text-zinc-600">Evidence-based.</span><br />Yours.
            </h2>
            <p className="text-zinc-500 text-base leading-relaxed mb-8">
              We built Basis because most supplement advice is generic or untrustworthy. Your protocol accounts for your goals, lifestyle, and biology — not someone else's.
            </p>
            <a
              href="#hero-input"
              className="inline-flex items-center gap-2 text-zinc-900 font-semibold px-5 py-3 rounded-xl transition-colors text-sm shadow-sm"
              style={{ background: '#e8e5e2' }}
              onMouseEnter={e => e.currentTarget.style.background = '#ffffff'}
              onMouseLeave={e => e.currentTarget.style.background = '#e8e5e2'}
            >
              Start building yours <IconArrow />
            </a>
          </div>
          <div className="flex flex-col gap-4">
            {TRUST_POINTS.map((point, i) => (
              <div
                key={point.title}
                className="flex gap-4 rounded-xl p-5"
                style={{ background: C.card, border: `1px solid ${C.border}` }}
              >
                <div
                  className="mt-0.5 w-9 h-9 rounded-lg flex items-center justify-center text-zinc-500 shrink-0"
                  style={{ background: C.card2 }}
                >
                  {ICONS[i]}
                </div>
                <div>
                  <h3 className="font-semibold text-zinc-100 mb-1 text-[15px]">{point.title}</h3>
                  <p className="text-zinc-500 text-sm leading-relaxed">{point.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

// ─── Goal Cards ───────────────────────────────────────────────────────────────

function GoalCards() {
  return (
    <section id="goals" className="py-24 px-5 sm:px-8" style={{ background: C.card, borderTop: `1px solid ${C.border}` }}>
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-14">
          <p className="text-emerald-500 text-xs font-bold tracking-[0.14em] uppercase mb-3">Every goal, covered</p>
          <h2 className="text-3xl sm:text-4xl font-bold text-zinc-100 tracking-tight">What are you optimizing for?</h2>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {GOAL_CARDS.map((card) => (
            <div
              key={card.title}
              className="group rounded-2xl p-6 cursor-pointer transition-all duration-200"
              style={{ background: C.card2, border: `1px solid ${C.border}` }}
              onMouseEnter={e => e.currentTarget.style.borderColor = 'rgba(255,255,255,0.13)'}
              onMouseLeave={e => e.currentTarget.style.borderColor = C.border}
            >
              <div className="text-3xl mb-4">{card.emoji}</div>
              <h3 className="font-semibold text-zinc-100 text-[17px] mb-2">{card.title}</h3>
              <p className="text-zinc-500 text-sm leading-relaxed mb-5">{card.description}</p>
              <div className="flex flex-wrap gap-1.5">
                {card.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-[11.5px] font-medium text-zinc-600 px-2.5 py-1 rounded-full"
                    style={{ background: C.card, border: `1px solid ${C.border}` }}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ─── Sample Preview ───────────────────────────────────────────────────────────

function SamplePreview() {
  return (
    <section id="preview" className="py-24 px-5 sm:px-8" style={{ background: C.bg, borderTop: `1px solid ${C.border}` }}>
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-14">
          <p className="text-emerald-500 text-xs font-bold tracking-[0.14em] uppercase mb-3">Sample protocol</p>
          <h2 className="text-3xl sm:text-4xl font-bold text-zinc-100 tracking-tight mb-4">Here's what your stack looks like</h2>
          <p className="text-zinc-500 text-lg max-w-md mx-auto">A sample protocol for sleep and stress relief.</p>
        </div>
        <div
          className="max-w-2xl mx-auto rounded-2xl overflow-hidden"
          style={{ border: `1px solid ${C.border2}` }}
        >
          {/* Header */}
          <div className="px-6 py-5 flex items-center justify-between" style={{ background: C.card }}>
            <div>
              <div className="flex items-center gap-2 mb-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-emerald-400 text-[10.5px] font-extrabold tracking-[0.18em] uppercase">Personalized Protocol</span>
              </div>
              <p className="text-zinc-100 font-semibold text-[17px]">Sleep + Stress Relief Stack</p>
            </div>
            <div className="text-right">
              <div className="text-zinc-600 text-xs font-medium mb-0.5">Compounds</div>
              <div className="text-zinc-100 font-bold text-2xl">4</div>
            </div>
          </div>

          {/* Goal tags */}
          <div className="px-6 py-3 flex gap-2 flex-wrap" style={{ background: C.card2, borderBottom: `1px solid ${C.border}` }}>
            {['Better Sleep', 'Stress Relief'].map((g) => (
              <span
                key={g}
                className="text-[11.5px] font-semibold text-emerald-400 px-3 py-1 rounded-full"
                style={{ background: 'rgba(74,222,128,0.10)', border: '1px solid rgba(74,222,128,0.22)' }}
              >
                {g}
              </span>
            ))}
          </div>

          {/* Items */}
          <div style={{ background: C.bg }}>
            {SAMPLE_STACK.map((item, i) => (
              <div
                key={item.name}
                className="px-6 py-4 flex items-start gap-4 transition-colors"
                style={{ borderBottom: i < SAMPLE_STACK.length - 1 ? `1px solid ${C.border}` : undefined }}
              >
                <div
                  className="w-7 h-7 rounded-full text-zinc-500 text-xs font-bold flex items-center justify-center shrink-0 mt-0.5"
                  style={{ background: C.card }}
                >
                  {i + 1}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-4 mb-0.5 flex-wrap">
                    <h4 className="font-semibold text-zinc-200 text-sm">{item.name}</h4>
                    <span
                      className="text-xs font-bold text-zinc-400 px-2.5 py-0.5 rounded-md shrink-0"
                      style={{ background: C.card }}
                    >
                      {item.dose}
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5 text-xs text-zinc-600 mb-1.5 font-medium">
                    <IconClock /> {item.timing}
                  </div>
                  <p className="text-zinc-600 text-xs leading-relaxed">{item.why}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Footer */}
          <div
            className="px-6 py-4 flex items-center justify-between gap-4 flex-wrap"
            style={{ background: C.card, borderTop: `1px solid ${C.border}` }}
          >
            <p className="text-xs text-zinc-600 leading-relaxed max-w-xs">Your full protocol unlocks after the intake questionnaire.</p>
            <a
              href="#hero-input"
              className="shrink-0 inline-flex items-center gap-1.5 text-zinc-900 text-xs font-semibold px-4 py-2.5 rounded-lg transition-colors shadow-sm"
              style={{ background: '#e8e5e2' }}
              onMouseEnter={e => e.currentTarget.style.background = '#ffffff'}
              onMouseLeave={e => e.currentTarget.style.background = '#e8e5e2'}
            >
              Build mine <IconArrow />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

// ─── Final CTA ────────────────────────────────────────────────────────────────

function FinalCTA() {
  const navigate = useNavigate()
  return (
    <section className="py-28 px-5 sm:px-8 relative overflow-hidden" style={{ background: C.card, borderTop: `1px solid ${C.border}` }}>
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse 70% 60% at 50% -10%, rgba(52,211,153,0.07) 0%, transparent 70%)' }}
      />
      <div className="max-w-2xl mx-auto text-center relative">
        <div
          className="inline-flex items-center gap-2 text-zinc-500 text-xs font-medium px-3.5 py-1.5 rounded-full mb-8"
          style={{ background: C.card2, border: `1px solid ${C.border}` }}
        >
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
          Free to start — no credit card required
        </div>
        <h2 className="text-3xl sm:text-4xl md:text-[2.8rem] font-bold text-zinc-100 tracking-tight mb-5 leading-[1.15]">
          Ready to build your <span className="text-emerald-400">personalized protocol?</span>
        </h2>
        <p className="text-zinc-500 text-lg leading-relaxed mb-10 max-w-lg mx-auto">
          Tell us what you want to improve. We'll hand you a stack built for you — not everyone else.
        </p>
        <button
          onClick={() => navigate('/build')}
          className="inline-flex items-center gap-2.5 text-zinc-900 font-semibold text-base px-7 py-4 rounded-xl transition-all duration-150 active:scale-[0.97]"
          style={{ background: '#e8e5e2' }}
          onMouseEnter={e => e.currentTarget.style.background = '#ffffff'}
          onMouseLeave={e => e.currentTarget.style.background = '#e8e5e2'}
        >
          Build My Stack <IconArrow />
        </button>
        <div className="mt-10 flex items-center justify-center gap-5 text-xs text-zinc-600 flex-wrap">
          {['Evidence-based', 'No spam, ever', 'Cancel anytime'].map((p) => (
            <span key={p} className="flex items-center gap-1.5">
              <span className="text-emerald-600"><IconCheck /></span>{p}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}

// ─── Footer ───────────────────────────────────────────────────────────────────

function Footer() {
  return (
    <footer className="py-10 px-5 sm:px-8" style={{ background: C.bg, borderTop: `1px solid ${C.border}` }}>
      <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-md bg-emerald-600 flex items-center justify-center shadow-sm">
            <div className="w-2.5 h-2.5 rounded-full bg-white opacity-90" />
          </div>
          <span className="font-semibold text-zinc-100 text-sm tracking-tight">Basis</span>
        </div>
        <p className="text-zinc-700 text-xs text-center leading-relaxed max-w-sm">
          Basis is not a medical service. Supplements are not drugs and are not intended to diagnose, treat, cure, or prevent any disease. Always consult your physician.
        </p>
        <div className="flex gap-5 text-xs text-zinc-700 font-medium">
          <a href="#" className="hover:text-zinc-400 transition-colors">Privacy</a>
          <a href="#" className="hover:text-zinc-400 transition-colors">Terms</a>
          <a href="#" className="hover:text-zinc-400 transition-colors">Contact</a>
        </div>
      </div>
    </footer>
  )
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function Landing() {
  return (
    <>
      <Hero />
      <HowItWorks />
      <TrustSection />
      <GoalCards />
      <SamplePreview />
      <FinalCTA />
      <Footer />
    </>
  )
}
