"use client"

import { createContext, useContext, useState, ReactNode } from "react"

export type Screen = "onboarding" | "home" | "transactions" | "goals" | "insights" | "profile" | "simulator" | "add-expense"

export interface Transaction {
  id: string
  amount: number
  category: string
  description: string
  date: string
  type: "expense" | "income"
}

export interface Goal {
  id: string
  name: string
  target: number
  current: number
  deadline: string
  icon: string
}

export interface UserProfile {
  name: string
  monthlyIncome: number
  savingsGoal: number
  onboardingComplete: boolean
}

export interface GamificationState {
  smartDecisionStreak: number
  futureYouScore: number
  regretAvoided: number
  lastStreakDate: string | null
  weeklyRegretAvoided: number
  decisionsThisWeek: number
}

interface AppContextType {
  screen: Screen
  setScreen: (screen: Screen) => void
  user: UserProfile
  setUser: (user: UserProfile) => void
  transactions: Transaction[]
  addTransaction: (transaction: Omit<Transaction, "id">) => void
  goals: Goal[]
  addGoal: (goal: Omit<Goal, "id">) => void
  updateGoal: (id: string, updates: Partial<Goal>) => void
  pendingExpense: { amount: number; category: string; description: string } | null
  setPendingExpense: (expense: { amount: number; category: string; description: string } | null) => void
  gamification: GamificationState
  recordSmartDecision: (savedAmount: number) => void
  showMicroIntervention: boolean
  setShowMicroIntervention: (show: boolean) => void
  spendingReductionPercent: number
  setSpendingReductionPercent: (percent: number) => void
}

const AppContext = createContext<AppContextType | undefined>(undefined)

const initialTransactions: Transaction[] = [
  { id: "1", amount: 450, category: "Food & Dining", description: "Zomato orders", date: "2026-04-05", type: "expense" },
  { id: "2", amount: 1200, category: "Shopping", description: "Amazon purchase", date: "2026-04-04", type: "expense" },
  { id: "3", amount: 350, category: "Transport", description: "Uber rides", date: "2026-04-03", type: "expense" },
  { id: "4", amount: 599, category: "Subscriptions", description: "Netflix + Spotify", date: "2026-04-01", type: "expense" },
  { id: "5", amount: 55000, category: "Salary", description: "April salary", date: "2026-04-01", type: "income" },
  { id: "6", amount: 800, category: "Food & Dining", description: "Restaurant dinner", date: "2026-03-30", type: "expense" },
  { id: "7", amount: 2500, category: "Utilities", description: "Electricity bill", date: "2026-03-28", type: "expense" },
  { id: "8", amount: 320, category: "Food & Dining", description: "Swiggy late night", date: "2026-04-02", type: "expense" },
  { id: "9", amount: 180, category: "Food & Dining", description: "Coffee runs", date: "2026-04-01", type: "expense" },
]

const initialGoals: Goal[] = [
  { id: "1", name: "Goa Trip", target: 35000, current: 18500, deadline: "2026-08-01", icon: "plane" },
  { id: "2", name: "Emergency Fund", target: 100000, current: 42000, deadline: "2026-12-31", icon: "shield" },
  { id: "3", name: "New Laptop", target: 80000, current: 25000, deadline: "2027-03-01", icon: "laptop" },
]

export function AppProvider({ children }: { children: ReactNode }) {
  const [screen, setScreen] = useState<Screen>("onboarding")
  const [user, setUser] = useState<UserProfile>({
    name: "",
    monthlyIncome: 0,
    savingsGoal: 20,
    onboardingComplete: false,
  })
  const [transactions, setTransactions] = useState<Transaction[]>(initialTransactions)
  const [goals, setGoals] = useState<Goal[]>(initialGoals)
  const [pendingExpense, setPendingExpense] = useState<{ amount: number; category: string; description: string } | null>(null)
  const [gamification, setGamification] = useState<GamificationState>({
    smartDecisionStreak: 3,
    futureYouScore: 72,
    regretAvoided: 15400,
    lastStreakDate: "2026-04-04",
    weeklyRegretAvoided: 8200,
    decisionsThisWeek: 5,
  })
  const [showMicroIntervention, setShowMicroIntervention] = useState(false)
  const [spendingReductionPercent, setSpendingReductionPercent] = useState(20)

  const addTransaction = (transaction: Omit<Transaction, "id">) => {
    const newTransaction = { ...transaction, id: Date.now().toString() }
    setTransactions((prev) => [newTransaction, ...prev])
  }

  const addGoal = (goal: Omit<Goal, "id">) => {
    const newGoal = { ...goal, id: Date.now().toString() }
    setGoals((prev) => [...prev, newGoal])
  }

  const updateGoal = (id: string, updates: Partial<Goal>) => {
    setGoals((prev) =>
      prev.map((goal) => (goal.id === id ? { ...goal, ...updates } : goal))
    )
  }

  const recordSmartDecision = (savedAmount: number) => {
    const today = new Date().toISOString().split("T")[0]
    setGamification((prev) => ({
      ...prev,
      smartDecisionStreak: prev.lastStreakDate === today ? prev.smartDecisionStreak : prev.smartDecisionStreak + 1,
      futureYouScore: Math.min(100, prev.futureYouScore + Math.floor(savedAmount / 100)),
      regretAvoided: prev.regretAvoided + savedAmount,
      lastStreakDate: today,
      weeklyRegretAvoided: prev.weeklyRegretAvoided + savedAmount,
      decisionsThisWeek: prev.decisionsThisWeek + 1,
    }))
  }

  return (
    <AppContext.Provider
      value={{
        screen,
        setScreen,
        user,
        setUser,
        transactions,
        addTransaction,
        goals,
        addGoal,
        updateGoal,
        pendingExpense,
        setPendingExpense,
        gamification,
        recordSmartDecision,
        showMicroIntervention,
        setShowMicroIntervention,
        spendingReductionPercent,
        setSpendingReductionPercent,
      }}
    >
      {children}
    </AppContext.Provider>
  )
}

export function useApp() {
  const context = useContext(AppContext)
  if (!context) {
    throw new Error("useApp must be used within an AppProvider")
  }
  return context
}
