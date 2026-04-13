import { useState, useRef, useCallback, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useGoals } from '../context/GoalContext'
import { buildStack } from '../data/supplements'
import { IconArrow, IconCheck, IconChevronLeft } from '../components/Icons'

// ─── Design tokens ────────────────────────────────────────────────────────────
const C = {
  bg:       '#0d0e10',
  card:     '#161719',
  card2:    '#1c1e21',
  border:   'rgba(255,255,255,0.07)',
  border2:  'rgba(255,255,255,0.13)',
  accent:   'rgba(159,140,255,0.09)',
  accentBd: 'rgba(159,140,255,0.28)',
  lav:      '#9F8CFF',
}

// ─── Data ────────────────────────────────────────────────────────────────────

const GOAL_CHIPS = [
  'Better Sleep', 'More Energy', 'Focus', 'Stress Relief',
  'Muscle Growth', 'Recovery', 'Longevity', 'Libido',
  'Hormonal Support', 'Fat Loss', 'Gut Health', 'Immune Support',
]

const INTENSITY_OPTIONS = [
  { value: 'minimal',       label: 'Essential',      count: '2–3' },
  { value: 'balanced',      label: 'Balanced',       count: '4–5' },
  { value: 'comprehensive', label: 'Comprehensive',  count: '6–7' },
]

const QUESTIONS = [
  {
    id: 'priority',
    question: 'Primary focus',
    options: [
      { value: 'performance',    label: 'Performance',    sub: 'Strength & output' },
      { value: 'mental-clarity', label: 'Mental Clarity', sub: 'Focus & cognition' },
      { value: 'recovery',       label: 'Recovery',       sub: 'Sleep & repair' },
      { value: 'longevity',      label: 'Longevity',      sub: 'Cellular health' },
      { value: 'daily-wellness', label: 'Daily Wellness', sub: 'Energy & balance' },
    ],
  },
  {
    id: 'sleep',
    question: 'Sleep quality',
    options: [
      { value: 'great',       label: 'Great' },
      { value: 'pretty-good', label: 'Pretty Good' },
      { value: 'hit-or-miss', label: 'Hit or Miss' },
      { value: 'struggling',  label: 'Struggling' },
    ],
  },
  {
    id: 'training',
    question: 'Training frequency',
    options: [
      { value: 'daily',  label: 'Daily',     sub: '6–7×/week' },
      { value: '3-5x',   label: '3–5×/week' },
      { value: '1-2x',   label: '1–2×/week' },
      { value: 'rarely', label: 'Rarely' },
    ],
  },
  {
    id: 'stress',
    question: 'Stress levels',
    options: [
      { value: 'low',       label: 'Low' },
      { value: 'moderate',  label: 'Moderate' },
      { value: 'high',      label: 'High' },
      { value: 'very-high', label: 'Very High' },
    ],
  },
  {
    id: 'caffeine',
    question: 'Caffeine use',
    options: [
      { value: 'yes-daily',    label: 'Daily' },
      { value: 'occasionally', label: 'Occasionally' },
      { value: 'rarely',       label: 'Rarely / Never' },
    ],
  },
]

const GENERATION_MESSAGES = [
  'Analyzing your goals…',
  'Matching compounds to your priorities…',
  'Cross-referencing the research…',
  'Considering timing and interactions…',
  'Finalizing your protocol…',
]

// ─── Option button ────────────────────────────────────────────────────────────

function OptionBtn({ opt, selected, onSelect }) {
  return (
    <button
      onClick={onSelect}
      className="flex flex-col items-start text-left px-4 py-3 rounded-xl transition-all duration-150 cursor-pointer w-full"
      style={{
        background: selected ? '#e8e5e2' : C.card2,
        border: `1px solid ${selected ? 'transparent' : C.border}`,
        color: selected ? '#0d0e10' : undefined,
      }}
    >
      <span className={`font-semibold text-sm ${selected ? 'text-[#0d0e10]' : 'text-zinc-200'}`}>
        {opt.label}
      </span>
      {opt.sub && (
        <span className={`text-xs mt-0.5 ${selected ? 'text-[#4a4846]' : 'text-zinc-600'}`}>
          {opt.sub}
        </span>
      )}
    </button>
  )
}

// ─── Option grid — handles 2/3/4/5 options without orphans ───────────────────
// n=5: uses a 6-column grid so the bottom row of 2 sits centered

function OptionsGrid({ options, questionId, local, setAnswer }) {
  const n = options.length

  const btn = (opt) => (
    <OptionBtn
      key={opt.value}
      opt={opt}
      selected={local[questionId] === opt.value}
      onSelect={() => setAnswer(questionId, opt.value)}
    />
  )

  if (n === 3) {
    return <div className="grid grid-cols-3 gap-2">{options.map(btn)}</div>
  }

  if (n === 5) {
    // 6-column grid: first 3 each span 2 cols, bottom 2 start at col 2 and span 2 → centered
    return (
      <div className="grid grid-cols-6 gap-2">
        <div className="col-span-2">{btn(options[0])}</div>
        <div className="col-span-2">{btn(options[1])}</div>
        <div className="col-span-2">{btn(options[2])}</div>
        <div className="col-start-2 col-span-2">{btn(options[3])}</div>
        <div className="col-span-2">{btn(options[4])}</div>
      </div>
    )
  }

  return <div className="grid grid-cols-2 gap-2">{options.map(btn)}</div>
}

// ─── Step Progress ────────────────────────────────────────────────────────────

function StepProgress({ currentStep }) {
  const steps = ['Goals', 'About You', 'Building']
  return (
    <div className="flex items-center justify-center gap-0 mb-12">
      {steps.map((label, i) => {
        const idx = i + 1
        const done = currentStep > idx
        const active = currentStep === idx
        return (
          <div key={label} className="flex items-center">
            <div className="flex flex-col items-center">
              <div
                className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all duration-300"
                style={{
                  background: done ? C.lav : active ? '#e8e5e2' : C.card2,
                  color: done || active ? '#0d0e10' : '#52525b',
                }}
              >
                {done ? <IconCheck size={13} /> : idx}
              </div>
              <span className={`mt-2 text-[11px] font-medium whitespace-nowrap ${active ? 'text-zinc-300' : 'text-zinc-600'}`}>
                {label}
              </span>
            </div>
            {i < steps.length - 1 && (
              <div
                className="w-16 sm:w-24 h-px mx-2 mb-5 transition-all duration-500"
                style={{ background: currentStep > idx ? 'rgba(159,140,255,0.35)' : C.border }}
              />
            )}
          </div>
        )
      })}
    </div>
  )
}

// ─── Step 1: Goals ────────────────────────────────────────────────────────────

function Step1({ onNext }) {
  const { goals: ctxGoals, setGoals } = useGoals()
  const [selectedChips, setSelectedChips] = useState(ctxGoals)
  const [inputValue, setInputValue] = useState(ctxGoals.join(' + '))
  const [focused, setFocused] = useState(false)
  const [shake, setShake] = useState(false)
  const inputRef = useRef(null)

  const handleChipClick = useCallback((chip) => {
    const next = selectedChips.includes(chip)
      ? selectedChips.filter((c) => c !== chip)
      : [...selectedChips, chip]
    setSelectedChips(next)
    setInputValue(next.join(' + '))
    setTimeout(() => inputRef.current?.focus(), 0)
  }, [selectedChips])

  const handleInputChange = (e) => {
    setInputValue(e.target.value)
    setSelectedChips([])
  }

  const handleNext = () => {
    const resolved = selectedChips.length > 0
      ? selectedChips
      : inputValue.split(/[+,]/).map((g) => g.trim()).filter(Boolean)
    if (resolved.length === 0) {
      setShake(true)
      setTimeout(() => setShake(false), 500)
      inputRef.current?.focus()
      return
    }
    setGoals(resolved)
    onNext()
  }

  return (
    <div className="animate-fade-up animation-fill-both max-w-2xl mx-auto">
      <div className="text-center mb-10">
        <h1 className="text-3xl sm:text-4xl font-bold text-zinc-100 tracking-tight mb-2">
          What are your goals?
        </h1>
        <p className="text-zinc-500 text-base">Select all that apply.</p>
      </div>

      {/* Chips */}
      <div className="flex flex-wrap justify-center gap-2 mb-6">
        {GOAL_CHIPS.map((chip) => {
          const active = selectedChips.includes(chip)
          return (
            <button
              key={chip}
              onClick={() => handleChipClick(chip)}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-[13px] font-medium transition-all duration-150 cursor-pointer select-none"
              style={{
                background: active ? C.accent : 'transparent',
                border: `1px solid ${active ? C.accentBd : C.border}`,
                color: active ? C.lav : '#a1a1aa',
              }}
            >
              {active && <span className="flex items-center" style={{ color: C.lav }}><IconCheck size={11} /></span>}
              {chip}
            </button>
          )
        })}
      </div>

      {/* Text input */}
      <div
        className="rounded-2xl transition-all duration-200 mb-6"
        style={{
          background: C.card,
          border: `1px solid ${focused ? C.accentBd : shake ? 'rgba(239,68,68,0.4)' : C.border}`,
          boxShadow: focused ? `0 0 0 3px rgba(159,140,255,0.08)` : undefined,
        }}
      >
        <textarea
          ref={inputRef}
          value={inputValue}
          onChange={handleInputChange}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          rows={2}
          placeholder="Or describe your goals in your own words…"
          className="w-full resize-none bg-transparent text-zinc-100 placeholder-zinc-600 text-base leading-relaxed px-5 pt-4 pb-2 rounded-2xl focus:outline-none font-medium"
        />
        <div className="px-5 pb-3 text-xs text-zinc-600">
          {selectedChips.length > 0
            ? `${selectedChips.length} selected`
            : 'Type freely or use chips above'}
        </div>
      </div>

      <div className="flex justify-end">
        <button
          onClick={handleNext}
          className="inline-flex items-center gap-2 font-semibold px-7 py-3.5 rounded-xl transition-all duration-150 text-[15px] active:scale-[0.97]"
          style={{ background: '#e8e5e2', color: '#0d0e10' }}
          onMouseEnter={e => e.currentTarget.style.background = '#ffffff'}
          onMouseLeave={e => e.currentTarget.style.background = '#e8e5e2'}
        >
          Continue <IconArrow />
        </button>
      </div>
    </div>
  )
}

// ─── Step 2: Personalization ──────────────────────────────────────────────────

function Step2({ onNext, onBack }) {
  const { answers, setAnswers } = useGoals()
  const [local, setLocal] = useState(answers)

  const setAnswer = (id, value) => setLocal((prev) => ({ ...prev, [id]: value }))

  const intensitySelected = local.intensity !== null
  const allAnswered = QUESTIONS.every((q) => local[q.id] !== null) && intensitySelected

  const handleNext = () => {
    setAnswers(local)
    onNext()
  }

  return (
    <div className="animate-fade-up animation-fill-both max-w-2xl mx-auto">
      <div className="text-center mb-10">
        <h1 className="text-3xl sm:text-4xl font-bold text-zinc-100 tracking-tight mb-2">
          About you
        </h1>
        <p className="text-zinc-500 text-base">A few quick questions to tailor your stack.</p>
      </div>

      <div className="flex flex-col gap-3 mb-8">

        {/* ── Stack size ──────────────────────────────────────────── */}
        <div
          className="rounded-2xl p-5"
          style={{ background: C.card, border: `1px solid ${C.border}` }}
        >
          <p className="text-zinc-300 font-semibold text-[14px] mb-3">Protocol size</p>
          <div className="grid grid-cols-3 gap-2">
            {INTENSITY_OPTIONS.map((opt) => {
              const selected = local.intensity === opt.value
              return (
                <button
                  key={opt.value}
                  onClick={() => setAnswer('intensity', opt.value)}
                  className="flex flex-col items-center text-center py-4 px-3 rounded-xl transition-all duration-150 cursor-pointer"
                  style={{
                    background: selected ? C.accent : C.card2,
                    border: `1px solid ${selected ? C.accentBd : C.border}`,
                  }}
                >
                  <span className="text-lg font-bold mb-0.5" style={{ color: selected ? C.lav : '#f4f4f5' }}>
                    {opt.count}
                  </span>
                  <span className="text-xs font-medium" style={{ color: selected ? '#8B7CF6' : '#52525b' }}>
                    {opt.label}
                  </span>
                </button>
              )
            })}
          </div>
        </div>

        {/* ── Lifestyle questions ────────────────────────────────── */}
        {QUESTIONS.map((q) => (
          <div
            key={q.id}
            className="rounded-2xl p-5"
            style={{ background: C.card, border: `1px solid ${C.border}` }}
          >
            <p className="text-zinc-400 font-medium text-[13px] mb-3">{q.question}</p>
            <OptionsGrid
              options={q.options}
              questionId={q.id}
              local={local}
              setAnswer={setAnswer}
            />
          </div>
        ))}
      </div>

      <div className="flex items-center justify-between">
        <button
          onClick={onBack}
          className="inline-flex items-center gap-1.5 text-zinc-600 hover:text-zinc-300 font-medium text-sm transition-colors"
        >
          <IconChevronLeft /> Back
        </button>
        <button
          onClick={handleNext}
          disabled={!allAnswered}
          className="inline-flex items-center gap-2 font-semibold px-7 py-3.5 rounded-xl transition-all duration-150 text-[15px]"
          style={{
            background: allAnswered ? '#e8e5e2' : C.card2,
            color: allAnswered ? '#0d0e10' : '#52525b',
            cursor: allAnswered ? 'pointer' : 'not-allowed',
          }}
          onMouseEnter={e => { if (allAnswered) e.currentTarget.style.background = '#ffffff' }}
          onMouseLeave={e => { if (allAnswered) e.currentTarget.style.background = '#e8e5e2' }}
        >
          Build My Stack <IconArrow />
        </button>
      </div>

      {!allAnswered && (
        <p className="text-center text-xs text-zinc-700 mt-3">
          {!intensitySelected ? 'Choose a protocol size' : 'Answer all questions to continue'}
        </p>
      )}
    </div>
  )
}

// ─── Step 3: Generation ───────────────────────────────────────────────────────

function Step3() {
  const navigate = useNavigate()
  const { goals, answers } = useGoals()
  const [msgIndex, setMsgIndex] = useState(0)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const msgTimer = setInterval(() => {
      setMsgIndex((i) => Math.min(i + 1, GENERATION_MESSAGES.length - 1))
    }, 1100)

    const totalMs = 5800
    const steps = 70
    let count = 0
    const progTimer = setInterval(() => {
      count++
      const raw = count / steps
      const eased = raw < 0.88 ? raw * 1.06 : 0.88 + (raw - 0.88) * 0.4
      setProgress(Math.min(eased * 100, 94))
      if (count >= steps) clearInterval(progTimer)
    }, totalMs / steps)

    const doneTimer = setTimeout(() => {
      buildStack(goals, answers)
      navigate('/results')
    }, totalMs + 300)

    return () => {
      clearInterval(msgTimer)
      clearInterval(progTimer)
      clearTimeout(doneTimer)
    }
  }, [goals, answers, navigate])

  return (
    <div className="flex flex-col items-center justify-center py-16 px-5 text-center max-w-sm mx-auto">
      {/* Pulsing rings */}
      <div className="relative w-24 h-24 mb-10 flex items-center justify-center">
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            className="absolute inset-0 rounded-full"
            style={{
              border: '1px solid rgba(159,140,255,0.22)',
              animation: 'pulseRing 2.4s ease-out infinite',
              animationDelay: `${i * 0.75}s`,
            }}
          />
        ))}
        <div
          className="relative z-10 w-12 h-12 rounded-full flex items-center justify-center"
          style={{ background: C.card2 }}
        >
          <div
            className="w-4 h-4 rounded-full"
            style={{ background: C.lav, animation: 'breathe 2s ease-in-out infinite' }}
          />
        </div>
      </div>

      <h2 className="text-2xl font-bold text-zinc-100 tracking-tight mb-3">
        Building your protocol
      </h2>

      <div className="h-5 mb-8 overflow-hidden">
        <p key={msgIndex} className="text-zinc-500 text-sm animate-fade-in animation-fill-both">
          {GENERATION_MESSAGES[msgIndex]}
        </p>
      </div>

      <div
        className="w-full max-w-[200px] rounded-full h-px overflow-hidden"
        style={{ background: C.card2 }}
      >
        <div
          className="h-full rounded-full transition-all duration-500 ease-out"
          style={{ width: `${progress}%`, background: C.lav }}
        />
      </div>
    </div>
  )
}

// ─── Build Page ───────────────────────────────────────────────────────────────

export default function Build() {
  const [step, setStep] = useState(1)

  const scrollTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })
  const goNext = () => { setStep((s) => s + 1); scrollTop() }
  const goBack = () => { setStep((s) => s - 1); scrollTop() }

  return (
    <div
      className="min-h-screen pt-28 pb-20 px-5 sm:px-8"
      style={{ background: C.bg }}
    >
      <div className="max-w-2xl mx-auto">
        <StepProgress currentStep={step} />
        {step === 1 && <Step1 onNext={goNext} />}
        {step === 2 && <Step2 onNext={goNext} onBack={goBack} />}
        {step === 3 && <Step3 />}
      </div>
    </div>
  )
}
