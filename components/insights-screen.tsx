"use client"

import { motion } from "framer-motion"
import { useApp } from "@/lib/app-context"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Lightbulb, TrendingUp, TrendingDown, Coffee, Sparkles, ArrowRight, CheckCircle2, Brain, Zap } from "lucide-react"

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
      gradient: "from-warning to-accent",
    },
    {
      type: "positive" as const,
      icon: TrendingUp,
      title: "You're doing better than last month",
      description: "Your spending is 12% lower than the same time last month. Keep it up!",
      action: null,
      impact: null,
      gradient: "from-success to-primary",
    },
    {
      type: "opportunity" as const,
      icon: Sparkles,
      title: "Subscription audit time",
      description: `You have ₹${subscriptionSpending.toLocaleString("en-IN")} in subscriptions. When did you last use all of them?`,
      action: "Review subscriptions",
      impact: "Potential savings available",
      gradient: "from-primary to-accent",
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
      gradient: "from-success to-emerald-500",
    },
  ]

  const getTypeStyles = (type: string) => {
    switch (type) {
      case "warning":
        return "border-warning/30"
      case "positive":
        return "border-success/30"
      case "opportunity":
        return "border-primary/30"
      default:
        return "border-border/50"
    }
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
        >
          <p className="text-xs uppercase tracking-wider text-primary font-semibold mb-1">Intelligence</p>
          <h1 className="text-2xl font-bold text-foreground mb-1">Insights</h1>
          <p className="text-sm text-muted-foreground">Personalized tips powered by your data</p>
        </motion.div>
      </div>

      {/* Featured Insight - Life Paths CTA */}
      <motion.div
        className="px-6 mb-6"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        <div className="relative">
          <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-primary to-accent opacity-80 blur-xl" />
          <Card className="relative p-6 bg-gradient-to-br from-primary via-primary to-accent border-0 overflow-hidden rounded-3xl">
            <div className="absolute -right-8 -bottom-8 w-40 h-40 bg-primary-foreground/10 rounded-full blur-2xl" />
            <div className="absolute right-8 top-4 w-20 h-20 border border-primary-foreground/20 rounded-full" />
            
            <div className="relative z-10">
              <div className="w-14 h-14 rounded-2xl bg-primary-foreground/20 backdrop-blur-sm flex items-center justify-center mb-4">
                <Brain className="w-7 h-7 text-primary-foreground" />
              </div>
              <p className="text-xs uppercase tracking-wider text-primary-foreground/70 font-semibold mb-2">Life Paths Engine</p>
              <h3 className="text-xl font-bold text-primary-foreground mb-2">What if you changed just one habit?</h3>
              <p className="text-sm text-primary-foreground/80 mb-5">
                See how your small choices today shape your tomorrow. Explore your alternate futures.
              </p>
              <Button
                onClick={() => setScreen("simulator")}
                className="bg-primary-foreground/20 backdrop-blur-sm border border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/30 transition-colors"
              >
                <Zap className="w-4 h-4 mr-2" />
                Try it now
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </div>
          </Card>
        </div>
      </motion.div>

      {/* Quick Stats */}
      <motion.div
        className="px-6 mb-6"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <h3 className="text-xs uppercase tracking-wider text-muted-foreground font-semibold mb-3">This Month</h3>
        <div className="grid grid-cols-2 gap-3">
          <Card className="p-4 bg-card/80 backdrop-blur-sm border-border/50">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-8 h-8 rounded-lg bg-destructive/20 flex items-center justify-center">
                <TrendingDown className="w-4 h-4 text-destructive" />
              </div>
              <span className="text-xs uppercase tracking-wider text-muted-foreground font-semibold">Spent</span>
            </div>
            <p className="text-xl font-bold text-foreground font-mono">
              ₹{monthlyExpenses.toLocaleString("en-IN")}
            </p>
          </Card>
          <Card className="p-4 bg-card/80 backdrop-blur-sm border-border/50">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-8 h-8 rounded-lg bg-success/20 flex items-center justify-center">
                <TrendingUp className="w-4 h-4 text-success" />
              </div>
              <span className="text-xs uppercase tracking-wider text-muted-foreground font-semibold">Saved</span>
            </div>
            <p className="text-xl font-bold text-foreground font-mono">
              ₹{Math.max(0, user.monthlyIncome - monthlyExpenses).toLocaleString("en-IN")}
            </p>
          </Card>
        </div>
      </motion.div>

      {/* Insights List */}
      <div className="px-6">
        <h3 className="text-xs uppercase tracking-wider text-muted-foreground font-semibold mb-3">Your Insights</h3>
        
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
              <Card className={`p-5 bg-card/80 backdrop-blur-sm ${getTypeStyles(insight.type)} overflow-hidden`}>
                <div className="flex gap-4">
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${insight.gradient} p-[1px] shrink-0`}>
                    <div className="w-full h-full rounded-xl bg-card flex items-center justify-center">
                      <Icon className="w-5 h-5 text-foreground" />
                    </div>
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold text-foreground mb-1">{insight.title}</h4>
                    <p className="text-sm text-muted-foreground mb-3">{insight.description}</p>
                    
                    {insight.action && (
                      <div className="flex items-center justify-between">
                        <motion.button
                          onClick={() => setScreen("simulator")}
                          className="text-sm font-medium text-primary flex items-center gap-1 hover:gap-2 transition-all"
                          whileHover={{ x: 2 }}
                        >
                          {insight.action}
                          <ArrowRight className="w-3 h-3" />
                        </motion.button>
                        {insight.impact && (
                          <span className="text-xs text-success font-medium font-mono">{insight.impact}</span>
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
        <Card className="p-4 bg-muted/30 border-border/30">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
              <Lightbulb className="w-5 h-5 text-primary" />
            </div>
            <p className="text-sm text-muted-foreground flex-1">
              New insights are generated based on your spending patterns. Check back regularly!
            </p>
          </div>
        </Card>
      </motion.div>
    </div>
  )
}
