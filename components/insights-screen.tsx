"use client"

import { motion } from "framer-motion"
import { useApp } from "@/lib/app-context"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Lightbulb, TrendingUp, TrendingDown, Coffee, Sparkles, ArrowRight, AlertTriangle, CheckCircle2 } from "lucide-react"

export function InsightsScreen() {
  const { transactions, user, setScreen } = useApp()

  const monthlyExpenses = transactions
    .filter((t) => t.type === "expense")
    .reduce((sum, t) => sum + t.amount, 0)

  const categorySpending = transactions
    .filter((t) => t.type === "expense")
    .reduce((acc, t) => {
      acc[t.category] = (acc[t.category] || 0) + t.amount
      return acc
    }, {} as Record<string, number>)

  const foodSpending = categorySpending["Food & Dining"] || 0
  const subscriptionSpending = categorySpending["Subscriptions"] || 0

  const savingsRate = user.monthlyIncome > 0 
    ? ((user.monthlyIncome - monthlyExpenses) / user.monthlyIncome * 100).toFixed(0)
    : "0"

  const insights = [
    {
      type: "warning" as const,
      icon: Coffee,
      title: "Food delivery adding up",
      description: `You've spent ₹${foodSpending.toLocaleString("en-IN")} on food this month. That's about ₹${Math.round(foodSpending / 30).toLocaleString("en-IN")} per day.`,
      action: "See what if you cut 20%",
      impact: `₹${Math.round(foodSpending * 0.2 * 12).toLocaleString("en-IN")}/year saved`,
    },
    {
      type: "tip" as const,
      icon: TrendingUp,
      title: "You're doing better than last month",
      description: "Your spending is 12% lower than the same time last month. Keep it up!",
      action: null,
      impact: null,
    },
    {
      type: "opportunity" as const,
      icon: Sparkles,
      title: "Subscription audit time",
      description: `You have ₹${subscriptionSpending.toLocaleString("en-IN")} in subscriptions. When did you last use all of them?`,
      action: "Review subscriptions",
      impact: "Potential savings available",
    },
    {
      type: "positive" as const,
      icon: CheckCircle2,
      title: `Saving ${savingsRate}% of your income`,
      description: parseInt(savingsRate) >= 20 
        ? "You're above the recommended 20% savings rate. Amazing work!" 
        : "Try to aim for 20% savings rate. You're getting there!",
      action: parseInt(savingsRate) < 20 ? "See how to improve" : null,
      impact: null,
    },
  ]

  const getTypeStyles = (type: string) => {
    switch (type) {
      case "warning":
        return "bg-warning/10 border-warning/30"
      case "tip":
        return "bg-primary/10 border-primary/30"
      case "opportunity":
        return "bg-accent/20 border-accent/40"
      case "positive":
        return "bg-success/10 border-success/30"
      default:
        return "bg-muted"
    }
  }

  const getIconStyles = (type: string) => {
    switch (type) {
      case "warning":
        return "bg-warning/20 text-warning"
      case "tip":
        return "bg-primary/20 text-primary"
      case "opportunity":
        return "bg-accent/30 text-accent-foreground"
      case "positive":
        return "bg-success/20 text-success"
      default:
        return "bg-muted text-muted-foreground"
    }
  }

  return (
    <div className="min-h-screen bg-background pb-24">
      {/* Header */}
      <div className="px-6 pt-8 pb-4">
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="text-2xl font-bold text-foreground mb-1">Insights</h1>
          <p className="text-muted-foreground">Personalized tips just for you</p>
        </motion.div>
      </div>

      {/* Featured Insight - Future Simulator CTA */}
      <motion.div
        className="px-6 mb-6"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        <Card className="p-6 bg-gradient-to-br from-primary to-primary/80 text-primary-foreground border-0 overflow-hidden relative">
          <div className="absolute -right-8 -bottom-8 w-32 h-32 bg-primary-foreground/10 rounded-full" />
          <div className="absolute right-12 top-4 w-16 h-16 bg-primary-foreground/5 rounded-full" />
          
          <div className="relative z-10">
            <div className="w-12 h-12 rounded-xl bg-primary-foreground/20 flex items-center justify-center mb-4">
              <Sparkles className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold mb-2">What if you changed just one habit?</h3>
            <p className="text-sm opacity-90 mb-4">
              See how your small choices today shape your tomorrow. Try the Future Regret Simulator.
            </p>
            <Button
              onClick={() => setScreen("simulator")}
              variant="secondary"
              className="bg-primary-foreground text-primary hover:bg-primary-foreground/90"
            >
              Try it now
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </div>
        </Card>
      </motion.div>

      {/* Quick Stats */}
      <motion.div
        className="px-6 mb-6"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <h3 className="text-sm font-medium text-muted-foreground mb-3">This Month</h3>
        <div className="grid grid-cols-2 gap-3">
          <Card className="p-4">
            <div className="flex items-center gap-2 mb-2">
              <TrendingDown className="w-4 h-4 text-destructive" />
              <span className="text-sm text-muted-foreground">Spent</span>
            </div>
            <p className="text-xl font-bold text-foreground">
              ₹{monthlyExpenses.toLocaleString("en-IN")}
            </p>
          </Card>
          <Card className="p-4">
            <div className="flex items-center gap-2 mb-2">
              <TrendingUp className="w-4 h-4 text-success" />
              <span className="text-sm text-muted-foreground">Saved</span>
            </div>
            <p className="text-xl font-bold text-foreground">
              ₹{Math.max(0, user.monthlyIncome - monthlyExpenses).toLocaleString("en-IN")}
            </p>
          </Card>
        </div>
      </motion.div>

      {/* Insights List */}
      <div className="px-6">
        <h3 className="text-sm font-medium text-muted-foreground mb-3">Your Insights</h3>
        
        {insights.map((insight, index) => {
          const Icon = insight.icon
          return (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 + index * 0.1 }}
              className="mb-4"
            >
              <Card className={`p-4 ${getTypeStyles(insight.type)}`}>
                <div className="flex gap-4">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${getIconStyles(insight.type)}`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold text-foreground mb-1">{insight.title}</h4>
                    <p className="text-sm text-muted-foreground mb-3">{insight.description}</p>
                    
                    {insight.action && (
                      <div className="flex items-center justify-between">
                        <button
                          onClick={() => setScreen("simulator")}
                          className="text-sm font-medium text-primary flex items-center gap-1"
                        >
                          {insight.action}
                          <ArrowRight className="w-3 h-3" />
                        </button>
                        {insight.impact && (
                          <span className="text-xs text-success font-medium">{insight.impact}</span>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              </Card>
            </motion.div>
          )
        })}
      </div>

      {/* Bottom Encouragement */}
      <motion.div
        className="px-6 mt-6"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.7 }}
      >
        <div className="flex items-center gap-3 p-4 bg-muted/50 rounded-xl">
          <Lightbulb className="w-5 h-5 text-primary" />
          <p className="text-sm text-muted-foreground">
            New insights are generated based on your spending patterns. Check back regularly!
          </p>
        </div>
      </motion.div>
    </div>
  )
}
