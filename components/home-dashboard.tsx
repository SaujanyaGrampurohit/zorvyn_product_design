"use client"

import { motion } from "framer-motion"
import { useApp } from "@/lib/app-context"
import { Card } from "@/components/ui/card"
import { 
  TrendingUp, 
  TrendingDown, 
  Sparkles, 
  ArrowRight, 
  ChevronRight,
  Flame,
  Brain,
  Shield,
  Target,
  Award
} from "lucide-react"

export function HomeDashboard() {
  const { user, transactions, goals, setScreen, gamification } = useApp()

  const thisMonthExpenses = transactions
    .filter((t) => t.type === "expense" && t.date.startsWith("2026-04"))
    .reduce((sum, t) => sum + t.amount, 0)

  const thisMonthIncome = transactions
    .filter((t) => t.type === "income" && t.date.startsWith("2026-04"))
    .reduce((sum, t) => sum + t.amount, 0)

  const balance = thisMonthIncome - thisMonthExpenses

  const spendingByCategory = transactions
    .filter((t) => t.type === "expense")
    .reduce((acc, t) => {
      acc[t.category] = (acc[t.category] || 0) + t.amount
      return acc
    }, {} as Record<string, number>)

  const topCategory = Object.entries(spendingByCategory).sort((a, b) => b[1] - a[1])[0]

  const greeting = () => {
    const hour = new Date().getHours()
    if (hour < 12) return "Good morning"
    if (hour < 17) return "Good afternoon"
    return "Good evening"
  }

  // Future You Score color based on value
  const getScoreColor = (score: number) => {
    if (score >= 80) return "text-success"
    if (score >= 60) return "text-primary"
    if (score >= 40) return "text-warning"
    return "text-destructive"
  }

  return (
    <div className="min-h-screen bg-background pb-24">
      {/* Header */}
      <div className="px-6 pt-8 pb-4">
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="flex items-center justify-between"
        >
          <div>
            <p className="text-muted-foreground mb-1">{greeting()},</p>
            <h1 className="text-2xl font-bold text-foreground">{user.name || "Friend"}</h1>
          </div>
          
          {/* Future You Score Badge */}
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", delay: 0.2 }}
            className="flex items-center gap-2 bg-card border border-border px-3 py-2 rounded-xl shadow-sm"
          >
            <Brain className={`w-5 h-5 ${getScoreColor(gamification.futureYouScore)}`} />
            <div>
              <p className="text-xs text-muted-foreground">Future You</p>
              <p className={`font-bold ${getScoreColor(gamification.futureYouScore)}`}>
                {gamification.futureYouScore}
              </p>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Gamification Stats */}
      <motion.div
        className="px-6 mb-4"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15 }}
      >
        <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide -mx-6 px-6">
          <Card className="px-4 py-3 flex items-center gap-3 shrink-0 bg-warning/5 border-warning/20">
            <div className="w-10 h-10 rounded-xl bg-warning/20 flex items-center justify-center">
              <Flame className="w-5 h-5 text-warning" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Streak</p>
              <p className="font-bold text-foreground">{gamification.smartDecisionStreak} days</p>
            </div>
          </Card>
          
          <Card className="px-4 py-3 flex items-center gap-3 shrink-0 bg-success/5 border-success/20">
            <div className="w-10 h-10 rounded-xl bg-success/20 flex items-center justify-center">
              <Shield className="w-5 h-5 text-success" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground">This Week</p>
              <p className="font-bold text-foreground">₹{gamification.weeklyRegretAvoided.toLocaleString("en-IN")} saved</p>
            </div>
          </Card>
          
          <Card className="px-4 py-3 flex items-center gap-3 shrink-0 bg-primary/5 border-primary/20">
            <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center">
              <Award className="w-5 h-5 text-primary" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Total Saved</p>
              <p className="font-bold text-foreground">₹{gamification.regretAvoided.toLocaleString("en-IN")}</p>
            </div>
          </Card>
        </div>
      </motion.div>

      {/* Main Balance Card */}
      <motion.div
        className="px-6 mb-6"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.2 }}
      >
        <Card className="p-6 bg-primary text-primary-foreground border-0 overflow-hidden relative">
          <div className="absolute top-0 right-0 w-32 h-32 bg-primary-foreground/5 rounded-full -translate-y-1/2 translate-x-1/2" />
          <div className="absolute bottom-0 left-0 w-24 h-24 bg-primary-foreground/5 rounded-full translate-y-1/2 -translate-x-1/2" />
          
          <div className="relative z-10">
            <p className="text-sm opacity-80 mb-1">This month you have</p>
            <h2 className="text-4xl font-bold mb-4">
              ₹{balance.toLocaleString("en-IN")}
            </h2>
            
            <div className="flex gap-6">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-primary-foreground/20 flex items-center justify-center">
                  <TrendingUp className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs opacity-70">Income</p>
                  <p className="font-semibold">₹{thisMonthIncome.toLocaleString("en-IN")}</p>
                </div>
              </div>
              
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-primary-foreground/20 flex items-center justify-center">
                  <TrendingDown className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs opacity-70">Spent</p>
                  <p className="font-semibold">₹{thisMonthExpenses.toLocaleString("en-IN")}</p>
                </div>
              </div>
            </div>
          </div>
        </Card>
      </motion.div>

      {/* Weekly Reflection Summary */}
      {gamification.weeklyRegretAvoided > 0 && (
        <motion.div
          className="px-6 mb-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.25 }}
        >
          <Card className="p-4 bg-gradient-to-br from-success/10 to-success/5 border-success/20">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-xl bg-success/20 flex items-center justify-center shrink-0">
                <Award className="w-5 h-5 text-success" />
              </div>
              <div className="flex-1">
                <p className="font-semibold text-foreground mb-1">Weekly Win</p>
                <p className="text-sm text-muted-foreground">
                  You avoided ₹{gamification.weeklyRegretAvoided.toLocaleString("en-IN")} in regret spending this week. 
                  That&apos;s {gamification.decisionsThisWeek} smart choices!
                </p>
              </div>
            </div>
          </Card>
        </motion.div>
      )}

      {/* Quick Insight - Life Paths Engine CTA */}
      <motion.div
        className="px-6 mb-6"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.3 }}
      >
        <button
          onClick={() => setScreen("simulator")}
          className="w-full"
        >
          <Card className="p-4 bg-gradient-to-br from-accent/30 to-accent/10 border-accent/30 hover:shadow-md transition-shadow">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-accent flex items-center justify-center">
                <Sparkles className="w-6 h-6 text-accent-foreground" />
              </div>
              <div className="flex-1 text-left">
                <p className="font-semibold text-foreground">Life Paths Engine</p>
                <p className="text-sm text-muted-foreground">
                  Explore how your choices shape your future
                </p>
              </div>
              <ArrowRight className="w-5 h-5 text-muted-foreground" />
            </div>
          </Card>
        </button>
      </motion.div>

      {/* Spending Pattern */}
      {topCategory && (
        <motion.div
          className="px-6 mb-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.35 }}
        >
          <h3 className="text-sm font-medium text-muted-foreground mb-3">This Week</h3>
          <Card className="p-4">
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm text-muted-foreground">Top spending</span>
              <span className="text-sm font-medium text-primary">{topCategory[0]}</span>
            </div>
            <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-primary rounded-full"
                initial={{ width: 0 }}
                animate={{ width: `${Math.min((topCategory[1] / thisMonthExpenses) * 100, 100)}%` }}
                transition={{ duration: 0.6, delay: 0.4 }}
              />
            </div>
            <p className="text-xs text-muted-foreground mt-2">
              ₹{topCategory[1].toLocaleString("en-IN")} of ₹{thisMonthExpenses.toLocaleString("en-IN")} total
            </p>
          </Card>
        </motion.div>
      )}

      {/* Goals Progress */}
      <motion.div
        className="px-6 mb-6"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.4 }}
      >
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-sm font-medium text-muted-foreground">Your Goals</h3>
          <button
            onClick={() => setScreen("goals")}
            className="text-sm text-primary font-medium flex items-center gap-1"
          >
            See all <ChevronRight className="w-4 h-4" />
          </button>
        </div>
        
        <div className="flex gap-3 overflow-x-auto pb-2 -mx-6 px-6 scrollbar-hide">
          {goals.slice(0, 3).map((goal, index) => {
            const progress = (goal.current / goal.target) * 100
            return (
              <motion.div
                key={goal.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3, delay: 0.5 + index * 0.1 }}
              >
                <Card className="p-4 min-w-[140px] bg-card">
                  <p className="font-medium text-foreground mb-1 truncate">{goal.name}</p>
                  <p className="text-xs text-muted-foreground mb-3">
                    ₹{goal.current.toLocaleString("en-IN")} / ₹{goal.target.toLocaleString("en-IN")}
                  </p>
                  <div className="w-full h-1.5 bg-muted rounded-full overflow-hidden">
                    <motion.div
                      className="h-full bg-success rounded-full"
                      initial={{ width: 0 }}
                      animate={{ width: `${progress}%` }}
                      transition={{ duration: 0.6, delay: 0.6 + index * 0.1 }}
                    />
                  </div>
                </Card>
              </motion.div>
            )
          })}
        </div>
      </motion.div>

      {/* Recent Transactions */}
      <motion.div
        className="px-6"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.5 }}
      >
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-sm font-medium text-muted-foreground">Recent Activity</h3>
          <button
            onClick={() => setScreen("transactions")}
            className="text-sm text-primary font-medium flex items-center gap-1"
          >
            View all <ChevronRight className="w-4 h-4" />
          </button>
        </div>
        
        <Card className="divide-y divide-border">
          {transactions.slice(0, 3).map((transaction) => (
            <div key={transaction.id} className="p-4 flex items-center justify-between">
              <div>
                <p className="font-medium text-foreground">{transaction.description}</p>
                <p className="text-sm text-muted-foreground">{transaction.category}</p>
              </div>
              <p className={`font-semibold ${transaction.type === "income" ? "text-success" : "text-foreground"}`}>
                {transaction.type === "income" ? "+" : "-"}₹{transaction.amount.toLocaleString("en-IN")}
              </p>
            </div>
          ))}
        </Card>
      </motion.div>
    </div>
  )
}
