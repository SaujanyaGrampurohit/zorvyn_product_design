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
  Award,
  Zap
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

  const getScoreColor = (score: number) => {
    if (score >= 80) return "text-success"
    if (score >= 60) return "text-primary"
    if (score >= 40) return "text-warning"
    return "text-destructive"
  }

  const getScoreGradient = (score: number) => {
    if (score >= 80) return "from-success to-primary"
    if (score >= 60) return "from-primary to-accent"
    if (score >= 40) return "from-warning to-accent"
    return "from-destructive to-warning"
  }

  return (
    <div className="min-h-screen bg-background pb-28 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-grid opacity-20 pointer-events-none" />
      <div className="absolute inset-0 bg-radial pointer-events-none" />
      
      {/* Header */}
      <div className="relative px-6 pt-10 pb-4">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex items-start justify-between"
        >
          <div>
            <p className="text-sm text-muted-foreground mb-1 font-medium">{greeting()}</p>
            <h1 className="text-2xl font-bold text-foreground">{user.name || "Guest"}</h1>
          </div>
          
          {/* Future You Score Badge */}
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", delay: 0.2 }}
            className="relative"
          >
            <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${getScoreGradient(gamification.futureYouScore)} opacity-20 blur-lg`} />
            <div className="relative glass px-4 py-3 rounded-2xl border border-border/50">
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${getScoreGradient(gamification.futureYouScore)} p-[1px]`}>
                  <div className="w-full h-full rounded-xl bg-card flex items-center justify-center">
                    <Brain className={`w-5 h-5 ${getScoreColor(gamification.futureYouScore)}`} />
                  </div>
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-wider text-muted-foreground font-semibold">Future You</p>
                  <p className={`text-xl font-bold font-mono ${getScoreColor(gamification.futureYouScore)}`}>
                    {gamification.futureYouScore}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Gamification Stats */}
      <motion.div
        className="px-6 mb-6"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15 }}
      >
        <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide -mx-6 px-6">
          <motion.div
            whileHover={{ scale: 1.02 }}
            className="relative shrink-0"
          >
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-warning/30 to-transparent blur-xl" />
            <Card className="relative px-4 py-3 flex items-center gap-3 bg-card/80 backdrop-blur-sm border-warning/20">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-warning to-accent/50 flex items-center justify-center">
                <Flame className="w-5 h-5 text-warning-foreground" />
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-wider text-muted-foreground font-semibold">Streak</p>
                <p className="font-bold text-foreground font-mono">{gamification.smartDecisionStreak} days</p>
              </div>
            </Card>
          </motion.div>
          
          <motion.div
            whileHover={{ scale: 1.02 }}
            className="relative shrink-0"
          >
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-success/30 to-transparent blur-xl" />
            <Card className="relative px-4 py-3 flex items-center gap-3 bg-card/80 backdrop-blur-sm border-success/20">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-success to-primary/50 flex items-center justify-center">
                <Shield className="w-5 h-5 text-success-foreground" />
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-wider text-muted-foreground font-semibold">This Week</p>
                <p className="font-bold text-foreground font-mono">₹{gamification.weeklyRegretAvoided.toLocaleString("en-IN")}</p>
              </div>
            </Card>
          </motion.div>
          
          <motion.div
            whileHover={{ scale: 1.02 }}
            className="relative shrink-0"
          >
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-primary/30 to-transparent blur-xl" />
            <Card className="relative px-4 py-3 flex items-center gap-3 bg-card/80 backdrop-blur-sm border-primary/20">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-accent/50 flex items-center justify-center">
                <Award className="w-5 h-5 text-primary-foreground" />
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-wider text-muted-foreground font-semibold">Total Saved</p>
                <p className="font-bold text-foreground font-mono">₹{gamification.regretAvoided.toLocaleString("en-IN")}</p>
              </div>
            </Card>
          </motion.div>
        </div>
      </motion.div>

      {/* Main Balance Card */}
      <motion.div
        className="px-6 mb-6"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        <div className="relative">
          <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-primary to-accent opacity-80 blur-xl" />
          <Card className="relative p-6 bg-gradient-to-br from-primary via-primary to-accent border-0 overflow-hidden rounded-3xl">
            {/* Decorative elements */}
            <div className="absolute top-0 right-0 w-40 h-40 bg-primary-foreground/10 rounded-full -translate-y-1/2 translate-x-1/4 blur-2xl" />
            <div className="absolute bottom-0 left-0 w-32 h-32 bg-primary-foreground/5 rounded-full translate-y-1/2 -translate-x-1/4 blur-xl" />
            <div className="absolute top-4 right-4 w-20 h-20 border border-primary-foreground/10 rounded-full" />
            <div className="absolute bottom-4 left-4 w-12 h-12 border border-primary-foreground/10 rounded-full" />
            
            <div className="relative z-10">
              <div className="flex items-center gap-2 mb-2">
                <p className="text-sm text-primary-foreground/80 font-medium">This month you have</p>
                <Zap className="w-4 h-4 text-primary-foreground/60" />
              </div>
              <motion.h2 
                className="text-5xl font-bold text-primary-foreground mb-6 font-mono tracking-tight"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.4, type: "spring" }}
              >
                ₹{balance.toLocaleString("en-IN")}
              </motion.h2>
              
              <div className="flex gap-6">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-primary-foreground/20 backdrop-blur-sm flex items-center justify-center">
                    <TrendingUp className="w-5 h-5 text-primary-foreground" />
                  </div>
                  <div>
                    <p className="text-xs text-primary-foreground/60 uppercase tracking-wider font-medium">Income</p>
                    <p className="font-bold text-primary-foreground font-mono">₹{thisMonthIncome.toLocaleString("en-IN")}</p>
                  </div>
                </div>
                
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-primary-foreground/20 backdrop-blur-sm flex items-center justify-center">
                    <TrendingDown className="w-5 h-5 text-primary-foreground" />
                  </div>
                  <div>
                    <p className="text-xs text-primary-foreground/60 uppercase tracking-wider font-medium">Spent</p>
                    <p className="font-bold text-primary-foreground font-mono">₹{thisMonthExpenses.toLocaleString("en-IN")}</p>
                  </div>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </motion.div>

      {/* Weekly Win Card */}
      {gamification.weeklyRegretAvoided > 0 && (
        <motion.div
          className="px-6 mb-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.25 }}
        >
          <Card className="relative p-5 overflow-hidden bg-card/80 backdrop-blur-sm border-success/30">
            <div className="absolute top-0 right-0 w-32 h-32 bg-success/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-2xl" />
            <div className="relative flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-success to-primary flex items-center justify-center shrink-0">
                <Award className="w-6 h-6 text-success-foreground" />
              </div>
              <div className="flex-1">
                <p className="text-xs uppercase tracking-wider text-success font-semibold mb-1">Weekly Win</p>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  You avoided <span className="text-foreground font-bold font-mono">₹{gamification.weeklyRegretAvoided.toLocaleString("en-IN")}</span> in regret spending. 
                  That&apos;s {gamification.decisionsThisWeek} smart choices this week.
                </p>
              </div>
            </div>
          </Card>
        </motion.div>
      )}

      {/* Life Paths Engine CTA */}
      <motion.div
        className="px-6 mb-6"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.3 }}
      >
        <motion.button
          onClick={() => setScreen("simulator")}
          className="w-full group"
          whileHover={{ scale: 1.01 }}
          whileTap={{ scale: 0.99 }}
        >
          <div className="relative">
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-accent via-primary to-accent opacity-30 blur-lg group-hover:opacity-50 transition-opacity" />
            <Card className="relative p-5 bg-card/80 backdrop-blur-sm border-primary/20 overflow-hidden rounded-2xl gradient-border">
              <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-br from-primary/20 to-transparent rounded-full -translate-y-1/2 translate-x-1/2" />
              <div className="relative flex items-center gap-4">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                  <Sparkles className="w-7 h-7 text-primary-foreground" />
                </div>
                <div className="flex-1 text-left">
                  <p className="text-xs uppercase tracking-wider text-primary font-semibold mb-1">Explore Your Future</p>
                  <p className="font-semibold text-foreground">Life Paths Engine</p>
                  <p className="text-sm text-muted-foreground">
                    See how your choices shape tomorrow
                  </p>
                </div>
                <ArrowRight className="w-5 h-5 text-primary group-hover:translate-x-1 transition-transform" />
              </div>
            </Card>
          </div>
        </motion.button>
      </motion.div>

      {/* Spending Pattern */}
      {topCategory && (
        <motion.div
          className="px-6 mb-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.35 }}
        >
          <h3 className="text-xs uppercase tracking-wider text-muted-foreground font-semibold mb-3">This Week</h3>
          <Card className="p-5 bg-card/80 backdrop-blur-sm">
            <div className="flex items-center justify-between mb-4">
              <span className="text-sm text-muted-foreground">Top spending category</span>
              <span className="text-sm font-semibold text-primary">{topCategory[0]}</span>
            </div>
            <div className="w-full h-2 bg-muted/50 rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-gradient-to-r from-primary to-accent rounded-full"
                initial={{ width: 0 }}
                animate={{ width: `${Math.min((topCategory[1] / thisMonthExpenses) * 100, 100)}%` }}
                transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
              />
            </div>
            <p className="text-xs text-muted-foreground mt-3 font-mono">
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
          <h3 className="text-xs uppercase tracking-wider text-muted-foreground font-semibold">Your Goals</h3>
          <button
            onClick={() => setScreen("goals")}
            className="text-sm text-primary font-medium flex items-center gap-1 hover:gap-2 transition-all"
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
                whileHover={{ scale: 1.02 }}
                className="shrink-0"
              >
                <Card className="p-4 min-w-[160px] bg-card/80 backdrop-blur-sm border-border/50">
                  <p className="font-semibold text-foreground mb-1 truncate">{goal.name}</p>
                  <p className="text-xs text-muted-foreground mb-3 font-mono">
                    ₹{goal.current.toLocaleString("en-IN")} / ₹{goal.target.toLocaleString("en-IN")}
                  </p>
                  <div className="w-full h-1.5 bg-muted/50 rounded-full overflow-hidden">
                    <motion.div
                      className="h-full bg-gradient-to-r from-success to-primary rounded-full"
                      initial={{ width: 0 }}
                      animate={{ width: `${progress}%` }}
                      transition={{ duration: 0.6, delay: 0.6 + index * 0.1 }}
                    />
                  </div>
                  <p className="text-[10px] text-muted-foreground mt-2 font-mono">{Math.round(progress)}% complete</p>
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
          <h3 className="text-xs uppercase tracking-wider text-muted-foreground font-semibold">Recent Activity</h3>
          <button
            onClick={() => setScreen("transactions")}
            className="text-sm text-primary font-medium flex items-center gap-1 hover:gap-2 transition-all"
          >
            View all <ChevronRight className="w-4 h-4" />
          </button>
        </div>
        
        <Card className="divide-y divide-border/50 bg-card/80 backdrop-blur-sm overflow-hidden">
          {transactions.slice(0, 3).map((transaction, index) => (
            <motion.div 
              key={transaction.id} 
              className="p-4 flex items-center justify-between hover:bg-muted/30 transition-colors"
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.6 + index * 0.05 }}
            >
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                  transaction.type === "income" 
                    ? "bg-success/10" 
                    : "bg-muted"
                }`}>
                  {transaction.type === "income" 
                    ? <TrendingUp className="w-5 h-5 text-success" />
                    : <TrendingDown className="w-5 h-5 text-muted-foreground" />
                  }
                </div>
                <div>
                  <p className="font-medium text-foreground">{transaction.description}</p>
                  <p className="text-xs text-muted-foreground">{transaction.category}</p>
                </div>
              </div>
              <p className={`font-bold font-mono ${transaction.type === "income" ? "text-success" : "text-foreground"}`}>
                {transaction.type === "income" ? "+" : "-"}₹{transaction.amount.toLocaleString("en-IN")}
              </p>
            </motion.div>
          ))}
        </Card>
      </motion.div>
    </div>
  )
}
