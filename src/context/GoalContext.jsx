import { createContext, useContext, useState } from 'react'

const GoalContext = createContext(null)

export function GoalProvider({ children }) {
  const [goals, setGoals] = useState([])
  const [answers, setAnswers] = useState({
    intensity: null,  // 'minimal' | 'balanced' | 'comprehensive'
    priority: null,   // 'performance' | 'recovery' | 'mental-clarity' | 'longevity' | 'daily-wellness'
    sleep: null,      // 'great' | 'pretty-good' | 'hit-or-miss' | 'struggling'
    training: null,   // 'daily' | '3-5x' | '1-2x' | 'rarely'
    stress: null,     // 'low' | 'moderate' | 'high' | 'very-high'
    caffeine: null,   // 'yes-daily' | 'occasionally' | 'rarely'
  })

  const reset = () => {
    setGoals([])
    setAnswers({ intensity: null, priority: null, sleep: null, training: null, stress: null, caffeine: null })
  }

  return (
    <GoalContext.Provider value={{ goals, setGoals, answers, setAnswers, reset }}>
      {children}
    </GoalContext.Provider>
  )
}

export function useGoals() {
  const ctx = useContext(GoalContext)
  if (!ctx) throw new Error('useGoals must be used inside GoalProvider')
  return ctx
}
