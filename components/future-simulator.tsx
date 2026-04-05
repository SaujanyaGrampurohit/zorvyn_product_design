"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { useApp } from "@/lib/app-context"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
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
  AlertTriangle
} from "lucide-react"

interface Scenario {
  id: string
  name: string
  description: string
  monthlySavings: number
  icon: typeof TrendingUp
  color: string
  outcomes: {
    sixMonths: {
      savings: number
      lifestyle: string
      emotion: "stressed" | "okay" | "great"
      opportunity: string
    }
    oneYear: {
      savings: number
      lifestyle: string
      emotion: "stressed" | "okay" | "great"
      opportunity: string
    }
    threeYears: {
      savings: number
      lifestyle: string
      emotion: "stressed" | "okay" | "great"
      opportunity: string
    }
  }
}

const emotionIcons = {
  stressed: Frown,
  okay: Smile,
  great: PartyPopper,
}

const emotionColors = {
  stressed: "text-destructive",
  okay: "text-warning",
  great: "text-success",
}

export function FutureSimulator() {
  const { user, transactions, setScreen, setPendingExpense, pendingExpense } = useApp()
  const [selectedScenario, setSelectedScenario] = useState<string | null>(null)
  const [timeframe, setTimeframe] = useState<"sixMonths" | "oneYear" | "threeYears">("oneYear")
  const [showComparison, setShowComparison] = useState(false)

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

  // Generate scenarios based on user's actual spending
  const scenarios: Scenario[] = [
    {
      id: "current",
      name: "Current Path",
      description: "If you keep spending like this",
      monthlySavings: currentMonthlySavings,
      icon: TrendingUp,
      color: "bg-muted",
      outcomes: {
        sixMonths: {
          savings: currentMonthlySavings * 6,
          lifestyle: "Same routine, same habits. Comfortable but not growing.",
          emotion: currentMonthlySavings > 10000 ? "okay" : "stressed",
          opportunity: currentMonthlySavings > 10000 ? "Small emergency fund building" : "Living paycheck to paycheck",
        },
        oneYear: {
          savings: currentMonthlySavings * 12,
          lifestyle: "Still renting the same place. No big changes.",
          emotion: currentMonthlySavings > 10000 ? "okay" : "stressed",
          opportunity: currentMonthlySavings > 10000 ? "Goa trip maybe possible" : "Dreams on hold",
        },
        threeYears: {
          savings: currentMonthlySavings * 36,
          lifestyle: currentMonthlySavings > 15000 ? "Some savings, but opportunities missed" : "Still in the same financial spot",
          emotion: currentMonthlySavings > 15000 ? "okay" : "stressed",
          opportunity: currentMonthlySavings > 15000 ? "Could afford a used bike" : "Major goals unreachable",
        },
      },
    },
    {
      id: "smart",
      name: "Smart Choices",
      description: "Cut 20% from food delivery + 1 subscription",
      monthlySavings: currentMonthlySavings + Math.round(foodSpending * 0.2) + Math.round(subscriptionSpending * 0.5),
      icon: Coffee,
      color: "bg-primary/20",
      outcomes: {
        sixMonths: {
          savings: (currentMonthlySavings + Math.round(foodSpending * 0.2) + Math.round(subscriptionSpending * 0.5)) * 6,
          lifestyle: "Cooking more at home. Feeling healthier and more in control.",
          emotion: "okay",
          opportunity: "Emergency fund is growing. Peace of mind increasing.",
        },
        oneYear: {
          savings: (currentMonthlySavings + Math.round(foodSpending * 0.2) + Math.round(subscriptionSpending * 0.5)) * 12,
          lifestyle: "You've built a habit. Friends notice you seem less stressed.",
          emotion: "great",
          opportunity: "Goa trip fully funded! Maybe even a better resort.",
        },
        threeYears: {
          savings: (currentMonthlySavings + Math.round(foodSpending * 0.2) + Math.round(subscriptionSpending * 0.5)) * 36,
          lifestyle: "Financial confidence. You're the friend others ask for money advice.",
          emotion: "great",
          opportunity: "Down payment for a bike or investing in yourself.",
        },
      },
    },
    {
      id: "aggressive",
      name: "Focused Saver",
      description: "40% less eating out + review all subscriptions",
      monthlySavings: currentMonthlySavings + Math.round(foodSpending * 0.4) + subscriptionSpending,
      icon: Sparkles,
      color: "bg-success/20",
      outcomes: {
        sixMonths: {
          savings: (currentMonthlySavings + Math.round(foodSpending * 0.4) + subscriptionSpending) * 6,
          lifestyle: "You've transformed your relationship with money.",
          emotion: "great",
          opportunity: "Emergency fund complete. Starting investment journey.",
        },
        oneYear: {
          savings: (currentMonthlySavings + Math.round(foodSpending * 0.4) + subscriptionSpending) * 12,
          lifestyle: "You're not just saving, you're building wealth.",
          emotion: "great",
          opportunity: "Multiple goals achieved. Confidence through the roof.",
        },
        threeYears: {
          savings: (currentMonthlySavings + Math.round(foodSpending * 0.4) + subscriptionSpending) * 36,
          lifestyle: "Financial freedom feels tangible. Options everywhere.",
          emotion: "great",
          opportunity: "House down payment or dream career switch possible.",
        },
      },
    },
  ]

  const selectedScenarioData = scenarios.find((s) => s.id === selectedScenario)

  // If coming from add-expense with a pending expense
  useEffect(() => {
    if (pendingExpense) {
      setShowComparison(true)
    }
  }, [pendingExpense])

  return (
    <div className="min-h-screen bg-background pb-24">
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
          <div>
            <h1 className="text-xl font-bold text-foreground">Future Regret Simulator</h1>
            <p className="text-sm text-muted-foreground">See where your choices lead</p>
          </div>
        </motion.div>
      </div>

      {/* Pending Expense Alert */}
      {pendingExpense && (
        <motion.div
          className="px-6 mb-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <Card className="p-4 bg-warning/10 border-warning/30">
            <div className="flex items-start gap-3">
              <AlertTriangle className="w-5 h-5 text-warning mt-0.5" />
              <div>
                <p className="font-medium text-foreground">About to spend ₹{pendingExpense.amount.toLocaleString("en-IN")}</p>
                <p className="text-sm text-muted-foreground mt-1">
                  on {pendingExpense.category}. See what this choice means for your future.
                </p>
              </div>
            </div>
          </Card>
        </motion.div>
      )}

      {/* Intro Card */}
      {!selectedScenario && !showComparison && (
        <motion.div
          className="px-6 mb-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <Card className="p-6 bg-gradient-to-br from-primary/5 to-accent/10 border-primary/20">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center">
                <Sparkles className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground">Your money has a story</h3>
                <p className="text-sm text-muted-foreground">Let&apos;s explore different chapters</p>
              </div>
            </div>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Every spending choice writes your future. This isn&apos;t about guilt — it&apos;s about seeing 
              the possibilities. Small changes today can unlock big dreams tomorrow.
            </p>
          </Card>
        </motion.div>
      )}

      {/* Scenario Selection */}
      {!selectedScenario && (
        <div className="px-6">
          <h3 className="text-sm font-medium text-muted-foreground mb-3">Choose a path to explore</h3>
          
          {scenarios.map((scenario, index) => {
            const Icon = scenario.icon
            const yearlyDiff = (scenario.monthlySavings - currentMonthlySavings) * 12
            
            return (
              <motion.div
                key={scenario.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 + index * 0.1 }}
                className="mb-4"
              >
                <button
                  onClick={() => setSelectedScenario(scenario.id)}
                  className="w-full text-left"
                >
                  <Card className={`p-4 hover:shadow-md transition-shadow ${scenario.id === "current" ? "" : "border-primary/30"}`}>
                    <div className="flex items-center gap-4">
                      <div className={`w-12 h-12 rounded-xl ${scenario.color} flex items-center justify-center`}>
                        <Icon className="w-6 h-6 text-foreground" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between">
                          <h4 className="font-semibold text-foreground">{scenario.name}</h4>
                          {yearlyDiff > 0 && (
                            <span className="text-xs font-medium text-success bg-success/10 px-2 py-1 rounded-full">
                              +₹{yearlyDiff.toLocaleString("en-IN")}/yr
                            </span>
                          )}
                        </div>
                        <p className="text-sm text-muted-foreground">{scenario.description}</p>
                        <p className="text-sm font-medium text-primary mt-1">
                          ₹{scenario.monthlySavings.toLocaleString("en-IN")}/month savings
                        </p>
                      </div>
                      <ChevronRight className="w-5 h-5 text-muted-foreground" />
                    </div>
                  </Card>
                </button>
              </motion.div>
            )
          })}
        </div>
      )}

      {/* Scenario Detail View */}
      {selectedScenarioData && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="px-6"
        >
          {/* Back button */}
          <button
            onClick={() => setSelectedScenario(null)}
            className="flex items-center gap-2 text-primary mb-4"
          >
            <ArrowLeft className="w-4 h-4" />
            <span className="text-sm font-medium">Back to paths</span>
          </button>

          {/* Scenario Header */}
          <Card className={`p-5 mb-6 ${selectedScenarioData.color} border-0`}>
            <div className="flex items-center gap-3 mb-3">
              {(() => {
                const Icon = selectedScenarioData.icon
                return (
                  <div className="w-10 h-10 rounded-xl bg-foreground/10 flex items-center justify-center">
                    <Icon className="w-5 h-5 text-foreground" />
                  </div>
                )
              })()}
              <div>
                <h3 className="font-bold text-foreground">{selectedScenarioData.name}</h3>
                <p className="text-sm text-muted-foreground">{selectedScenarioData.description}</p>
              </div>
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-bold text-foreground">
                ₹{selectedScenarioData.monthlySavings.toLocaleString("en-IN")}
              </span>
              <span className="text-muted-foreground">/month in savings</span>
            </div>
          </Card>

          {/* Timeframe Selector */}
          <div className="flex gap-2 mb-6">
            {(["sixMonths", "oneYear", "threeYears"] as const).map((tf) => (
              <button
                key={tf}
                onClick={() => setTimeframe(tf)}
                className={`flex-1 py-3 rounded-xl text-sm font-medium transition-colors ${
                  timeframe === tf
                    ? "bg-primary text-primary-foreground"
                    : "bg-muted text-muted-foreground"
                }`}
              >
                {tf === "sixMonths" ? "6 Months" : tf === "oneYear" ? "1 Year" : "3 Years"}
              </button>
            ))}
          </div>

          {/* Future Visualization */}
          <AnimatePresence mode="wait">
            <motion.div
              key={timeframe}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
            >
              <Card className="p-6 mb-6">
                <div className="text-center mb-6">
                  <p className="text-sm text-muted-foreground mb-2">
                    You in {timeframe === "sixMonths" ? "6 months" : timeframe === "oneYear" ? "1 year" : "3 years"}
                  </p>
                  {(() => {
                    const outcome = selectedScenarioData.outcomes[timeframe]
                    const EmotionIcon = emotionIcons[outcome.emotion]
                    return (
                      <>
                        <div className="flex justify-center mb-4">
                          <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            transition={{ type: "spring", delay: 0.2 }}
                            className={`w-20 h-20 rounded-full bg-muted flex items-center justify-center ${emotionColors[outcome.emotion]}`}
                          >
                            <EmotionIcon className="w-10 h-10" />
                          </motion.div>
                        </div>
                        <motion.div
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 0.3 }}
                        >
                          <p className="text-3xl font-bold text-foreground mb-2">
                            ₹{outcome.savings.toLocaleString("en-IN")}
                          </p>
                          <p className="text-sm text-muted-foreground">saved</p>
                        </motion.div>
                      </>
                    )
                  })()}
                </div>

                {(() => {
                  const outcome = selectedScenarioData.outcomes[timeframe]
                  return (
                    <div className="space-y-4">
                      <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.4 }}
                        className="p-4 bg-muted/50 rounded-xl"
                      >
                        <p className="text-sm font-medium text-foreground mb-1">Your Life</p>
                        <p className="text-sm text-muted-foreground">{outcome.lifestyle}</p>
                      </motion.div>
                      
                      <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.5 }}
                        className="p-4 bg-primary/5 rounded-xl border border-primary/20"
                      >
                        <div className="flex items-center gap-2 mb-1">
                          <Sparkles className="w-4 h-4 text-primary" />
                          <p className="text-sm font-medium text-foreground">What This Unlocks</p>
                        </div>
                        <p className="text-sm text-muted-foreground">{outcome.opportunity}</p>
                      </motion.div>
                    </div>
                  )
                })()}
              </Card>

              {/* Comparison with current path */}
              {selectedScenarioData.id !== "current" && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6 }}
                >
                  <Card className="p-4 bg-success/10 border-success/30">
                    <div className="flex items-center gap-3">
                      <TrendingUp className="w-5 h-5 text-success" />
                      <div>
                        <p className="font-medium text-foreground">
                          ₹{(selectedScenarioData.outcomes[timeframe].savings - scenarios[0].outcomes[timeframe].savings).toLocaleString("en-IN")} more
                        </p>
                        <p className="text-sm text-muted-foreground">
                          than your current path
                        </p>
                      </div>
                    </div>
                  </Card>
                </motion.div>
              )}

              {/* Action Button */}
              {selectedScenarioData.id !== "current" && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.7 }}
                  className="mt-6"
                >
                  <Button
                    onClick={() => setScreen("goals")}
                    className="w-full py-6"
                  >
                    Start This Path
                    <Sparkles className="w-4 h-4 ml-2" />
                  </Button>
                </motion.div>
              )}
            </motion.div>
          </AnimatePresence>
        </motion.div>
      )}

      {/* Real-world Impact Examples */}
      {!selectedScenario && (
        <motion.div
          className="px-6 mt-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          <h3 className="text-sm font-medium text-muted-foreground mb-3">Real Impact Examples</h3>
          
          <div className="space-y-3">
            <Card className="p-4 flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-orange-100 dark:bg-orange-900/30 flex items-center justify-center">
                <Coffee className="w-5 h-5 text-orange-600 dark:text-orange-400" />
              </div>
              <p className="text-sm text-muted-foreground flex-1">
                <span className="text-foreground font-medium">₹100/day on coffee</span>
                {" "}= ₹36,500/year = Your Goa trip
              </p>
            </Card>
            
            <Card className="p-4 flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center">
                <Plane className="w-5 h-5 text-blue-600 dark:text-blue-400" />
              </div>
              <p className="text-sm text-muted-foreground flex-1">
                <span className="text-foreground font-medium">Cutting 2 subscriptions</span>
                {" "}= ₹15,000/year = Weekend getaways
              </p>
            </Card>
            
            <Card className="p-4 flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center">
                <Home className="w-5 h-5 text-green-600 dark:text-green-400" />
              </div>
              <p className="text-sm text-muted-foreground flex-1">
                <span className="text-foreground font-medium">₹5,000/month savings</span>
                {" "}= Home down payment in 5 years
              </p>
            </Card>
          </div>
        </motion.div>
      )}
    </div>
  )
}
