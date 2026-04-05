"use client"

import { useState, useEffect, useCallback } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { useApp } from "@/lib/app-context"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Slider } from "@/components/ui/slider"
import { 
  ArrowLeft, 
  Sparkles, 
  TrendingUp, 
  Plane, 
  Home, 
  Heart, 
  Coffee,
  Frown,
  Smile,
  PartyPopper,
  ChevronRight,
  AlertTriangle,
  Shield,
  Zap,
  Brain,
  Target,
  Flame,
  Award,
  Clock,
  ArrowUpRight,
  Check,
  X,
  Umbrella,
  Map,
  Wallet,
  HeartHandshake
} from "lucide-react"

// Emotion configuration with colors tied to emotional states
const emotionConfig = {
  stressed: { 
    icon: Frown, 
    label: "Anxious", 
    color: "text-destructive", 
    bgColor: "bg-destructive/10",
    gradientFrom: "from-destructive/20",
    gradientTo: "to-destructive/5"
  },
  cautious: { 
    icon: Smile, 
    label: "Cautious", 
    color: "text-warning", 
    bgColor: "bg-warning/10",
    gradientFrom: "from-warning/20",
    gradientTo: "to-warning/5"
  },
  hopeful: { 
    icon: Smile, 
    label: "Hopeful", 
    color: "text-primary", 
    bgColor: "bg-primary/10",
    gradientFrom: "from-primary/20",
    gradientTo: "to-primary/5"
  },
  empowered: { 
    icon: PartyPopper, 
    label: "Empowered", 
    color: "text-success", 
    bgColor: "bg-success/10",
    gradientFrom: "from-success/20",
    gradientTo: "to-success/5"
  },
}

type EmotionType = keyof typeof emotionConfig

// Future You Snapshot - Lifestyle differences
interface LifestyleSnapshot {
  travel: { current: string; alternate: string }
  emergency: { current: string; alternate: string }
  freedom: { current: string; alternate: string }
  living: { current: string; alternate: string }
}

// Calculate regret intensity based on behavior
function calculateRegretIntensity(
  amount: number,
  frequency: number,
  monthlyIncome: number,
  goalProgress: number
): number {
  const incomeImpact = (amount / monthlyIncome) * 100
  const frequencyMultiplier = Math.min(frequency / 10, 2)
  const goalImpact = (1 - goalProgress) * 30
  
  return Math.min(100, Math.round(incomeImpact * frequencyMultiplier + goalImpact))
}

export function FutureSimulator() {
  const { 
    user, 
    transactions, 
    goals,
    setScreen, 
    setPendingExpense, 
    pendingExpense,
    gamification,
    recordSmartDecision,
    spendingReductionPercent,
    setSpendingReductionPercent
  } = useApp()
  
  const [selectedPath, setSelectedPath] = useState<number>(1) // 0: current, 1: smart, 2: focused
  const [timeframe, setTimeframe] = useState<"sixMonths" | "oneYear" | "threeYears">("oneYear")
  const [showLifeSnapshot, setShowLifeSnapshot] = useState(false)
  const [showGoalImpact, setShowGoalImpact] = useState(false)
  const [animatingPath, setAnimatingPath] = useState(false)
  const [showCelebration, setShowCelebration] = useState(false)

  // Calculate spending patterns
  const monthlyExpenses = transactions
    .filter((t) => t.type === "expense")
    .reduce((sum, t) => sum + t.amount, 0)

  const foodSpending = transactions
    .filter((t) => t.type === "expense" && t.category === "Food & Dining")
    .reduce((sum, t) => sum + t.amount, 0)

  const subscriptionSpending = transactions
    .filter((t) => t.type === "expense" && t.category === "Subscriptions")
    .reduce((sum, t) => sum + t.amount, 0)

  const currentMonthlySavings = Math.max(0, user.monthlyIncome - monthlyExpenses)
  
  // Dynamic savings based on slider
  const smartSavings = currentMonthlySavings + Math.round((foodSpending + subscriptionSpending) * (spendingReductionPercent / 100))
  const focusedSavings = currentMonthlySavings + Math.round((foodSpending + subscriptionSpending) * 0.5)

  // Calculate goal impact
  const primaryGoal = goals[0]
  const goalProgress = primaryGoal ? primaryGoal.current / primaryGoal.target : 0
  
  // Regret intensity meter
  const regretIntensity = pendingExpense 
    ? calculateRegretIntensity(pendingExpense.amount, 5, user.monthlyIncome, goalProgress)
    : calculateRegretIntensity(foodSpending, 8, user.monthlyIncome, goalProgress)

  // Generate path data based on slider
  const generatePathData = useCallback((pathIndex: number) => {
    const savings = pathIndex === 0 ? currentMonthlySavings : pathIndex === 1 ? smartSavings : focusedSavings
    const multiplier = { sixMonths: 6, oneYear: 12, threeYears: 36 }
    const totalSavings = savings * multiplier[timeframe]
    
    const emotionByPath: EmotionType[] = pathIndex === 0 
      ? ["stressed", "stressed", "cautious"] 
      : pathIndex === 1 
        ? ["cautious", "hopeful", "empowered"]
        : ["hopeful", "empowered", "empowered"]
    
    const emotionIndex = timeframe === "sixMonths" ? 0 : timeframe === "oneYear" ? 1 : 2
    
    return {
      savings: totalSavings,
      monthlySavings: savings,
      emotion: emotionByPath[emotionIndex],
      stressLevel: pathIndex === 0 ? 75 - (timeframe === "threeYears" ? 10 : 0) : pathIndex === 1 ? 35 : 15,
    }
  }, [currentMonthlySavings, smartSavings, focusedSavings, timeframe])

  const pathData = [
    generatePathData(0),
    generatePathData(1),
    generatePathData(2),
  ]

  // Life snapshots for each path
  const lifeSnapshots: Record<number, LifestyleSnapshot> = {
    0: {
      travel: { current: "Cancels trips due to lack of savings", alternate: "Books spontaneous trips stress-free" },
      emergency: { current: "Worries about unexpected expenses", alternate: "Has a solid safety net" },
      freedom: { current: "Feels restricted by money", alternate: "Makes choices freely" },
      living: { current: "Living month to month", alternate: "Building long-term wealth" },
    },
    1: {
      travel: { current: "Plans trips but sometimes skips", alternate: "Takes planned vacations confidently" },
      emergency: { current: "Has some buffer but feels uneasy", alternate: "Emergency fund growing steadily" },
      freedom: { current: "Making trade-offs constantly", alternate: "More breathing room in budget" },
      living: { current: "Getting by with effort", alternate: "Building momentum" },
    },
    2: {
      travel: { current: "Books trips confidently", alternate: "Upgrades experiences guilt-free" },
      emergency: { current: "Emergency fund is solid", alternate: "Multiple months of runway" },
      freedom: { current: "Good financial control", alternate: "True financial freedom" },
      living: { current: "Building wealth steadily", alternate: "On track for major milestones" },
    },
  }

  // Goal impact calculations
  const calculateGoalDelay = (currentPath: number) => {
    if (!primaryGoal) return 0
    const remaining = primaryGoal.target - primaryGoal.current
    const currentRate = pathData[currentPath].monthlySavings * 0.3 // Assume 30% goes to this goal
    const baseRate = pathData[0].monthlySavings * 0.3
    
    if (baseRate <= 0) return 0
    
    const baseMonths = remaining / baseRate
    const newMonths = currentRate > 0 ? remaining / currentRate : baseMonths * 2
    
    return Math.round(baseMonths - newMonths)
  }

  const handleSliderChange = (values: number[]) => {
    setAnimatingPath(true)
    setSpendingReductionPercent(values[0])
    setTimeout(() => setAnimatingPath(false), 300)
  }

  const handleStartPath = () => {
    if (selectedPath > 0) {
      const savedAmount = pathData[selectedPath].monthlySavings - pathData[0].monthlySavings
      recordSmartDecision(savedAmount)
      setShowCelebration(true)
      setTimeout(() => {
        setShowCelebration(false)
        setPendingExpense(null)
        setScreen("goals")
      }, 2000)
    }
  }

  const handleSkipExpense = () => {
    if (pendingExpense) {
      recordSmartDecision(pendingExpense.amount)
      setShowCelebration(true)
      setTimeout(() => {
        setShowCelebration(false)
        setPendingExpense(null)
        setScreen("home")
      }, 2000)
    }
  }

  // Timeframe labels
  const timeframeLabels = {
    sixMonths: "6 Months",
    oneYear: "1 Year",
    threeYears: "3 Years"
  }

  return (
    <div className="min-h-screen bg-background pb-24">
      {/* Celebration Overlay */}
      <AnimatePresence>
        {showCelebration && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-background z-50 flex items-center justify-center"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", delay: 0.1 }}
              className="text-center px-6"
            >
              <motion.div
                initial={{ rotate: 0 }}
                animate={{ rotate: 360 }}
                transition={{ duration: 0.5 }}
                className="w-24 h-24 rounded-full bg-success/20 flex items-center justify-center mx-auto mb-6"
              >
                <Award className="w-12 h-12 text-success" />
              </motion.div>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="text-2xl font-bold text-foreground mb-2"
              >
                Smart Decision!
              </motion.p>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="text-muted-foreground"
              >
                Your Future You just got a little brighter
              </motion.p>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6 }}
                className="mt-4 flex items-center justify-center gap-2"
              >
                <Flame className="w-5 h-5 text-warning" />
                <span className="font-semibold text-foreground">
                  {gamification.smartDecisionStreak + 1} day streak!
                </span>
              </motion.div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Header */}
      <div className="px-6 pt-8 pb-4">
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center gap-4"
        >
          <button
            onClick={() => {
              setPendingExpense(null)
              setScreen("home")
            }}
            className="w-10 h-10 rounded-full bg-muted flex items-center justify-center"
          >
            <ArrowLeft className="w-5 h-5 text-foreground" />
          </button>
          <div className="flex-1">
            <h1 className="text-xl font-bold text-foreground">Life Paths Engine</h1>
            <p className="text-sm text-muted-foreground">See how your choices shape tomorrow</p>
          </div>
          {/* Future You Score */}
          <div className="flex items-center gap-2 bg-primary/10 px-3 py-1.5 rounded-full">
            <Brain className="w-4 h-4 text-primary" />
            <span className="text-sm font-semibold text-primary">{gamification.futureYouScore}</span>
          </div>
        </motion.div>
      </div>

      {/* Gamification Stats Bar */}
      <motion.div
        className="px-6 mb-4"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide -mx-6 px-6">
          <Card className="px-4 py-2.5 flex items-center gap-2 shrink-0 bg-warning/5 border-warning/20">
            <Flame className="w-4 h-4 text-warning" />
            <div>
              <p className="text-xs text-muted-foreground">Streak</p>
              <p className="font-semibold text-foreground text-sm">{gamification.smartDecisionStreak} days</p>
            </div>
          </Card>
          <Card className="px-4 py-2.5 flex items-center gap-2 shrink-0 bg-success/5 border-success/20">
            <Shield className="w-4 h-4 text-success" />
            <div>
              <p className="text-xs text-muted-foreground">Regret Avoided</p>
              <p className="font-semibold text-foreground text-sm">₹{gamification.weeklyRegretAvoided.toLocaleString("en-IN")}</p>
            </div>
          </Card>
          <Card className="px-4 py-2.5 flex items-center gap-2 shrink-0 bg-primary/5 border-primary/20">
            <Target className="w-4 h-4 text-primary" />
            <div>
              <p className="text-xs text-muted-foreground">This Week</p>
              <p className="font-semibold text-foreground text-sm">{gamification.decisionsThisWeek} smart choices</p>
            </div>
          </Card>
        </div>
      </motion.div>

      {/* Pending Expense Alert with Micro Intervention */}
      {pendingExpense && (
        <motion.div
          className="px-6 mb-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <Card className="p-4 bg-gradient-to-br from-warning/10 to-warning/5 border-warning/30">
            <div className="flex items-start gap-3 mb-3">
              <AlertTriangle className="w-5 h-5 text-warning mt-0.5" />
              <div className="flex-1">
                <p className="font-medium text-foreground">
                  About to spend ₹{pendingExpense.amount.toLocaleString("en-IN")}
                </p>
                <p className="text-sm text-muted-foreground mt-0.5">
                  on {pendingExpense.category}
                </p>
              </div>
            </div>
            
            {/* Micro intervention insight */}
            <div className="bg-background/80 rounded-xl p-3 mb-3">
              <p className="text-sm text-muted-foreground">
                <span className="text-foreground font-medium">If you repeat this 5x/week</span>
                {" → "}₹{(pendingExpense.amount * 5 * 4 * 12).toLocaleString("en-IN")}/year
              </p>
            </div>

            <div className="flex gap-2">
              <Button
                variant="outline"
                size="sm"
                className="flex-1 border-success/30 text-success hover:bg-success/10"
                onClick={handleSkipExpense}
              >
                <X className="w-4 h-4 mr-1" />
                Skip This Time
              </Button>
              <Button
                variant="outline"
                size="sm"
                className="flex-1"
                onClick={() => {
                  setPendingExpense(null)
                  setScreen("add-expense")
                }}
              >
                <Check className="w-4 h-4 mr-1" />
                I Need This
              </Button>
            </div>
          </Card>
        </motion.div>
      )}

      {/* Regret Intensity Meter */}
      <motion.div
        className="px-6 mb-6"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15 }}
      >
        <Card className="p-4">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <Heart className="w-4 h-4 text-muted-foreground" />
              <span className="text-sm font-medium text-foreground">Regret Intensity</span>
            </div>
            <span className={`text-sm font-medium ${
              regretIntensity < 30 ? "text-success" : regretIntensity < 60 ? "text-warning" : "text-destructive"
            }`}>
              {regretIntensity < 30 ? "Low" : regretIntensity < 60 ? "Moderate" : "High"}
            </span>
          </div>
          <div className="h-2 bg-muted rounded-full overflow-hidden">
            <motion.div
              className={`h-full rounded-full ${
                regretIntensity < 30 ? "bg-success" : regretIntensity < 60 ? "bg-warning" : "bg-destructive"
              }`}
              initial={{ width: 0 }}
              animate={{ width: `${regretIntensity}%` }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            />
          </div>
          <p className="text-xs text-muted-foreground mt-2">
            Based on your spending patterns and goal progress
          </p>
        </Card>
      </motion.div>

      {/* Timeframe Selector */}
      <motion.div
        className="px-6 mb-6"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
      >
        <div className="flex gap-2">
          {(["sixMonths", "oneYear", "threeYears"] as const).map((tf) => (
            <button
              key={tf}
              onClick={() => setTimeframe(tf)}
              className={`flex-1 py-3 rounded-xl text-sm font-medium transition-all ${
                timeframe === tf
                  ? "bg-primary text-primary-foreground shadow-md"
                  : "bg-muted text-muted-foreground hover:bg-muted/80"
              }`}
            >
              {timeframeLabels[tf]}
            </button>
          ))}
        </div>
      </motion.div>

      {/* Interactive Spending Reduction Slider */}
      <motion.div
        className="px-6 mb-6"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.25 }}
      >
        <Card className="p-5">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Zap className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium text-foreground">Adjust Your Path</span>
            </div>
            <span className="text-lg font-bold text-primary">{spendingReductionPercent}% reduction</span>
          </div>
          
          <Slider
            value={[spendingReductionPercent]}
            onValueChange={handleSliderChange}
            max={50}
            min={0}
            step={5}
            className="mb-4"
          />
          
          <div className="flex justify-between text-xs text-muted-foreground">
            <span>Current habits</span>
            <span>Maximum savings</span>
          </div>
        </Card>
      </motion.div>

      {/* Path Comparison Cards */}
      <motion.div
        className="px-6 mb-6"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
      >
        <h3 className="text-sm font-medium text-muted-foreground mb-3">Your Alternate Futures</h3>
        
        <div className="space-y-3">
          {[
            { id: 0, name: "Current Path", description: "Keep current habits", icon: Clock },
            { id: 1, name: "Smart Choices", description: `${spendingReductionPercent}% spending reduction`, icon: TrendingUp },
            { id: 2, name: "Focused Saver", description: "50% discretionary cut", icon: Sparkles },
          ].map((path, index) => {
            const data = pathData[path.id]
            const emotionData = emotionConfig[data.emotion]
            const EmotionIcon = emotionData.icon
            const PathIcon = path.icon
            const isSelected = selectedPath === path.id
            const goalDelay = calculateGoalDelay(path.id)

            return (
              <motion.div
                key={path.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ 
                  opacity: 1, 
                  x: 0,
                  scale: animatingPath && isSelected ? 1.02 : 1
                }}
                transition={{ delay: 0.35 + index * 0.1 }}
              >
                <button
                  onClick={() => setSelectedPath(path.id)}
                  className="w-full text-left"
                >
                  <Card className={`p-4 transition-all ${
                    isSelected 
                      ? `ring-2 ring-primary shadow-lg ${emotionData.bgColor}` 
                      : "hover:shadow-md"
                  }`}>
                    <div className="flex items-center gap-4">
                      <div className={`w-12 h-12 rounded-xl ${
                        isSelected ? emotionData.bgColor : "bg-muted"
                      } flex items-center justify-center transition-colors`}>
                        <PathIcon className={`w-6 h-6 ${isSelected ? emotionData.color : "text-muted-foreground"}`} />
                      </div>
                      
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2">
                          <h4 className="font-semibold text-foreground">{path.name}</h4>
                          {isSelected && (
                            <motion.span
                              initial={{ scale: 0 }}
                              animate={{ scale: 1 }}
                              className={`text-xs px-2 py-0.5 rounded-full ${emotionData.bgColor} ${emotionData.color}`}
                            >
                              {emotionData.label}
                            </motion.span>
                          )}
                        </div>
                        <p className="text-sm text-muted-foreground">{path.description}</p>
                        
                        {isSelected && primaryGoal && goalDelay !== 0 && (
                          <motion.p
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            className={`text-xs mt-1 ${goalDelay > 0 ? "text-success" : "text-destructive"}`}
                          >
                            <Target className="w-3 h-3 inline mr-1" />
                            {goalDelay > 0 
                              ? `Reaches ${primaryGoal.name} ${goalDelay} months faster`
                              : `Delays ${primaryGoal.name} by ${Math.abs(goalDelay)} months`
                            }
                          </motion.p>
                        )}
                      </div>
                      
                      <div className="text-right">
                        <motion.p 
                          className="text-lg font-bold text-foreground"
                          key={data.savings}
                          initial={{ scale: 1.1 }}
                          animate={{ scale: 1 }}
                        >
                          ₹{data.savings.toLocaleString("en-IN")}
                        </motion.p>
                        <div className="flex items-center gap-1 justify-end">
                          <EmotionIcon className={`w-3 h-3 ${emotionData.color}`} />
                          <p className={`text-xs ${emotionData.color}`}>
                            {100 - data.stressLevel}% peace
                          </p>
                        </div>
                      </div>
                    </div>
                  </Card>
                </button>
              </motion.div>
            )
          })}
        </div>
      </motion.div>

      {/* Future You Snapshot */}
      <motion.div
        className="px-6 mb-6"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
      >
        <button
          onClick={() => setShowLifeSnapshot(!showLifeSnapshot)}
          className="w-full"
        >
          <Card className="p-4 bg-gradient-to-br from-accent/20 to-accent/5 border-accent/30">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-accent/30 flex items-center justify-center">
                  <Map className="w-5 h-5 text-accent-foreground" />
                </div>
                <div className="text-left">
                  <p className="font-medium text-foreground">Future You Snapshot</p>
                  <p className="text-sm text-muted-foreground">See lifestyle differences</p>
                </div>
              </div>
              <ChevronRight className={`w-5 h-5 text-muted-foreground transition-transform ${showLifeSnapshot ? "rotate-90" : ""}`} />
            </div>
          </Card>
        </button>

        <AnimatePresence>
          {showLifeSnapshot && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="overflow-hidden"
            >
              <div className="pt-3 space-y-3">
                {[
                  { key: "travel", icon: Plane, label: "Travel" },
                  { key: "emergency", icon: Umbrella, label: "Emergency Readiness" },
                  { key: "freedom", icon: Wallet, label: "Financial Freedom" },
                  { key: "living", icon: HeartHandshake, label: "Living Conditions" },
                ].map((item) => {
                  const snapshot = lifeSnapshots[selectedPath]
                  const data = snapshot[item.key as keyof LifestyleSnapshot]
                  const Icon = item.icon
                  
                  return (
                    <Card key={item.key} className="p-4">
                      <div className="flex items-start gap-3">
                        <div className="w-8 h-8 rounded-lg bg-muted flex items-center justify-center shrink-0">
                          <Icon className="w-4 h-4 text-muted-foreground" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-xs font-medium text-muted-foreground mb-1">{item.label}</p>
                          <div className="space-y-2">
                            <div className="flex items-start gap-2">
                              <X className="w-3 h-3 text-destructive mt-0.5 shrink-0" />
                              <p className="text-sm text-muted-foreground">{data.current}</p>
                            </div>
                            <div className="flex items-start gap-2">
                              <Check className="w-3 h-3 text-success mt-0.5 shrink-0" />
                              <p className="text-sm text-foreground font-medium">{data.alternate}</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </Card>
                  )
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Goal Impact Overlay */}
      {primaryGoal && (
        <motion.div
          className="px-6 mb-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.55 }}
        >
          <button
            onClick={() => setShowGoalImpact(!showGoalImpact)}
            className="w-full"
          >
            <Card className="p-4 bg-gradient-to-br from-primary/10 to-primary/5 border-primary/20">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center">
                    <Target className="w-5 h-5 text-primary" />
                  </div>
                  <div className="text-left">
                    <p className="font-medium text-foreground">Goal Impact</p>
                    <p className="text-sm text-muted-foreground">How this affects {primaryGoal.name}</p>
                  </div>
                </div>
                <ChevronRight className={`w-5 h-5 text-muted-foreground transition-transform ${showGoalImpact ? "rotate-90" : ""}`} />
              </div>
            </Card>
          </button>

          <AnimatePresence>
            {showGoalImpact && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="overflow-hidden"
              >
                <Card className="mt-3 p-5">
                  <div className="text-center mb-4">
                    <p className="text-sm text-muted-foreground mb-1">{primaryGoal.name} Progress</p>
                    <p className="text-3xl font-bold text-foreground">
                      {Math.round(goalProgress * 100)}%
                    </p>
                  </div>
                  
                  <div className="h-3 bg-muted rounded-full overflow-hidden mb-4">
                    <motion.div
                      className="h-full bg-primary rounded-full"
                      initial={{ width: 0 }}
                      animate={{ width: `${goalProgress * 100}%` }}
                      transition={{ duration: 0.8 }}
                    />
                  </div>

                  <div className="grid grid-cols-3 gap-2 text-center">
                    {pathData.map((data, index) => {
                      const delay = calculateGoalDelay(index)
                      const names = ["Current", "Smart", "Focused"]
                      return (
                        <div 
                          key={index}
                          className={`p-3 rounded-xl ${
                            selectedPath === index ? "bg-primary/10 ring-1 ring-primary" : "bg-muted/50"
                          }`}
                        >
                          <p className="text-xs text-muted-foreground mb-1">{names[index]}</p>
                          <p className={`text-sm font-semibold ${
                            delay > 0 ? "text-success" : delay < 0 ? "text-destructive" : "text-foreground"
                          }`}>
                            {delay > 0 ? `${delay}mo faster` : delay < 0 ? `${Math.abs(delay)}mo slower` : "On track"}
                          </p>
                        </div>
                      )
                    })}
                  </div>
                </Card>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      )}

      {/* Emotionally Intelligent Insight Card */}
      <motion.div
        className="px-6 mb-6"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
      >
        <Card className="p-5 bg-gradient-to-br from-success/10 to-success/5 border-success/20">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-xl bg-success/20 flex items-center justify-center shrink-0">
              <Heart className="w-5 h-5 text-success" />
            </div>
            <div>
              <p className="font-medium text-foreground mb-1">A gentle thought</p>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {selectedPath === 0 
                  ? "Small changes here could unlock something meaningful. You don't have to change everything — just enough to feel more in control."
                  : selectedPath === 1
                    ? "You're finding a balance that works. This path shows you can enjoy life while building security. That's real wisdom."
                    : "You're building something powerful. This level of focus creates the freedom to make choices from abundance, not scarcity."
                }
              </p>
            </div>
          </div>
        </Card>
      </motion.div>

      {/* Action Button */}
      {selectedPath > 0 && (
        <motion.div
          className="px-6 pb-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.65 }}
        >
          <Button
            onClick={handleStartPath}
            className="w-full py-6 text-base"
          >
            <span>Start This Path</span>
            <ArrowUpRight className="w-5 h-5 ml-2" />
          </Button>
          <p className="text-center text-xs text-muted-foreground mt-3">
            We&apos;ll help you stay on track with gentle reminders
          </p>
        </motion.div>
      )}
    </div>
  )
}
