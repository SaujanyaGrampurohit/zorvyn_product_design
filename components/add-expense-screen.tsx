"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { useApp } from "@/lib/app-context"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { 
  ArrowLeft, 
  UtensilsCrossed, 
  ShoppingBag, 
  Car, 
  Tv, 
  Zap, 
  Briefcase,
  MoreHorizontal,
  Sparkles,
  Check,
  TrendingDown,
  Target,
  Brain,
  X
} from "lucide-react"

const categories = [
  { id: "food", name: "Food & Dining", icon: UtensilsCrossed, gradient: "from-orange-500 to-red-500" },
  { id: "shopping", name: "Shopping", icon: ShoppingBag, gradient: "from-pink-500 to-rose-500" },
  { id: "transport", name: "Transport", icon: Car, gradient: "from-blue-500 to-cyan-500" },
  { id: "subscriptions", name: "Subscriptions", icon: Tv, gradient: "from-purple-500 to-violet-500" },
  { id: "utilities", name: "Utilities", icon: Zap, gradient: "from-yellow-500 to-amber-500" },
  { id: "income", name: "Income", icon: Briefcase, gradient: "from-emerald-500 to-teal-500" },
  { id: "other", name: "Other", icon: MoreHorizontal, gradient: "from-gray-500 to-slate-500" },
]

export function AddExpenseScreen() {
  const { 
    setScreen, 
    addTransaction, 
    setPendingExpense, 
    goals,
    showMicroIntervention,
    setShowMicroIntervention,
    recordSmartDecision
  } = useApp()
  
  const [amount, setAmount] = useState("")
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null)
  const [description, setDescription] = useState("")
  const [showSuccess, setShowSuccess] = useState(false)
  const [reducedAmount, setReducedAmount] = useState(0)
  const [showSmartSave, setShowSmartSave] = useState(false)

  const selectedCategoryData = categories.find((c) => c.id === selectedCategory)
  const isIncome = selectedCategory === "income"
  const numericAmount = parseFloat(amount) || 0
  
  // Trigger micro intervention for expenses over threshold
  useEffect(() => {
    if (numericAmount >= 300 && !isIncome && selectedCategory) {
      const timer = setTimeout(() => {
        setShowMicroIntervention(true)
      }, 500)
      return () => clearTimeout(timer)
    } else {
      setShowMicroIntervention(false)
    }
  }, [numericAmount, isIncome, selectedCategory, setShowMicroIntervention])

  // Calculate yearly impact
  const weeklyFrequency = selectedCategory === "food" ? 5 : selectedCategory === "subscriptions" ? 1 : 3
  const yearlyImpact = numericAmount * weeklyFrequency * 52

  // Primary goal
  const primaryGoal = goals[0]
  const goalImpactMonths = primaryGoal && numericAmount > 0
    ? Math.round((numericAmount * 12) / (primaryGoal.target - primaryGoal.current) * 10) / 10
    : 0

  const handleSave = () => {
    if (!amount || !selectedCategory) return

    const finalAmount = reducedAmount > 0 ? numericAmount - reducedAmount : numericAmount

    addTransaction({
      amount: finalAmount,
      category: selectedCategoryData?.name || "Other",
      description: description || selectedCategoryData?.name || "Transaction",
      date: new Date().toISOString().split("T")[0],
      type: isIncome ? "income" : "expense",
    })

    if (reducedAmount > 0) {
      recordSmartDecision(reducedAmount)
    }

    setShowSuccess(true)
    setTimeout(() => {
      setScreen("transactions")
    }, 1500)
  }

  const handleSimulate = () => {
    if (!amount || !selectedCategory) return
    
    setPendingExpense({
      amount: numericAmount,
      category: selectedCategoryData?.name || "Other",
      description: description || selectedCategoryData?.name || "Transaction",
    })
    setScreen("simulator")
  }

  const handleReduceAmount = (percent: number) => {
    const reduction = Math.round(numericAmount * (percent / 100))
    setReducedAmount(reduction)
    setShowSmartSave(true)
  }

  const handleSkipExpense = () => {
    recordSmartDecision(numericAmount)
    setShowSuccess(true)
    setTimeout(() => {
      setScreen("home")
    }, 1500)
  }

  return (
    <div className="min-h-screen bg-background pb-24 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-grid opacity-20 pointer-events-none" />
      <div className="absolute inset-0 bg-radial pointer-events-none" />
      
      {/* Header */}
      <div className="relative px-6 pt-10 pb-4">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center gap-4"
        >
          <motion.button
            onClick={() => setScreen("home")}
            whileTap={{ scale: 0.9 }}
            className="w-11 h-11 rounded-xl glass flex items-center justify-center"
          >
            <ArrowLeft className="w-5 h-5 text-foreground" />
          </motion.button>
          <div>
            <p className="text-xs uppercase tracking-wider text-primary font-semibold mb-1">New Entry</p>
            <h1 className="text-xl font-bold text-foreground">Add Transaction</h1>
          </div>
        </motion.div>
      </div>

      {/* Success Animation */}
      <AnimatePresence>
        {showSuccess && (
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
              className="text-center"
            >
              <div className="relative">
                <div className={`absolute inset-0 rounded-full ${reducedAmount > 0 ? "bg-success/30" : "bg-primary/30"} blur-xl`} />
                <div className={`relative w-20 h-20 rounded-full bg-gradient-to-br ${reducedAmount > 0 ? "from-success to-primary" : "from-primary to-accent"} p-[2px] mx-auto mb-4`}>
                  <div className="w-full h-full rounded-full bg-card flex items-center justify-center">
                    <Check className={`w-10 h-10 ${reducedAmount > 0 ? "text-success" : "text-primary"}`} />
                  </div>
                </div>
              </div>
              <p className="text-xl font-bold text-foreground">
                {reducedAmount > 0 ? "Smart Save!" : "Saved!"}
              </p>
              <p className="text-muted-foreground">
                {reducedAmount > 0 
                  ? `You saved ₹${reducedAmount.toLocaleString("en-IN")} this time`
                  : "Transaction recorded"
                }
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Amount Input */}
      <motion.div
        className="px-6 mb-6"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        <Card className="p-8 text-center bg-card/80 backdrop-blur-sm border-border/50">
          <p className="text-xs uppercase tracking-wider text-muted-foreground font-semibold mb-4">Enter amount</p>
          <div className="flex items-center justify-center gap-2">
            <span className="text-4xl font-mono text-muted-foreground">₹</span>
            <Input
              type="number"
              placeholder="0"
              value={amount}
              onChange={(e) => {
                setAmount(e.target.value)
                setReducedAmount(0)
                setShowSmartSave(false)
              }}
              className="text-5xl font-bold font-mono text-center border-0 bg-transparent p-0 h-auto focus-visible:ring-0 max-w-[200px]"
              autoFocus
            />
          </div>
          
          {/* Smart Save Indicator */}
          <AnimatePresence>
            {showSmartSave && reducedAmount > 0 && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="mt-6 p-4 bg-success/10 border border-success/20 rounded-xl"
              >
                <p className="text-sm text-success font-semibold">
                  Smart saving: ₹{reducedAmount.toLocaleString("en-IN")}
                </p>
                <p className="text-xs text-muted-foreground mt-1 font-mono">
                  Final amount: ₹{(numericAmount - reducedAmount).toLocaleString("en-IN")}
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </Card>
      </motion.div>

      {/* Category Selection */}
      <motion.div
        className="px-6 mb-6"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <h3 className="text-xs uppercase tracking-wider text-muted-foreground font-semibold mb-3">Category</h3>
        <div className="grid grid-cols-4 gap-3">
          {categories.map((category, index) => {
            const Icon = category.icon
            const isSelected = selectedCategory === category.id
            
            return (
              <motion.button
                key={category.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.25 + index * 0.03 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setSelectedCategory(category.id)}
                className={`relative p-3 rounded-xl flex flex-col items-center gap-2 transition-all ${
                  isSelected
                    ? "ring-2 ring-primary bg-card/80"
                    : "bg-card/50 hover:bg-card/80"
                }`}
              >
                <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${category.gradient} p-[1px]`}>
                  <div className="w-full h-full rounded-xl bg-card flex items-center justify-center">
                    <Icon className="w-5 h-5 text-foreground" />
                  </div>
                </div>
                <span className="text-[10px] font-semibold text-foreground truncate w-full text-center uppercase tracking-wider">
                  {category.name.split(" ")[0]}
                </span>
                {isSelected && (
                  <motion.div
                    layoutId="category-indicator"
                    className="absolute -bottom-1 w-1 h-1 rounded-full bg-primary"
                  />
                )}
              </motion.button>
            )
          })}
        </div>
      </motion.div>

      {/* Description */}
      <motion.div
        className="px-6 mb-6"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        <h3 className="text-xs uppercase tracking-wider text-muted-foreground font-semibold mb-3">Note (optional)</h3>
        <Input
          placeholder="What was this for?"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="bg-card/50 border-border/50 backdrop-blur-sm"
        />
      </motion.div>

      {/* Action Buttons */}
      <motion.div
        className="px-6"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <div className="space-y-3">
          <Button
            onClick={handleSave}
            disabled={!amount || !selectedCategory}
            className="w-full py-6 bg-gradient-to-r from-primary to-accent hover:opacity-90 transition-opacity glow-sm disabled:opacity-40 disabled:glow-none font-semibold"
          >
            {isIncome ? "Add Income" : reducedAmount > 0 ? `Save ₹${(numericAmount - reducedAmount).toLocaleString("en-IN")}` : "Save Expense"}
          </Button>
          
          {!isIncome && amount && selectedCategory && (
            <Button
              onClick={handleSimulate}
              variant="outline"
              className="w-full py-6 border-primary/30 text-primary hover:bg-primary/5 hover:border-primary/50 transition-all"
            >
              <Sparkles className="w-4 h-4 mr-2" />
              See Future Impact First
            </Button>
          )}
        </div>
      </motion.div>

      {/* Quick Amount Buttons */}
      {!amount && (
        <motion.div
          className="px-6 mt-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          <p className="text-xs uppercase tracking-wider text-muted-foreground font-semibold mb-3 text-center">Quick amounts</p>
          <div className="flex justify-center gap-3">
            {[100, 500, 1000, 2000].map((quickAmount) => (
              <motion.button
                key={quickAmount}
                onClick={() => setAmount(quickAmount.toString())}
                whileTap={{ scale: 0.95 }}
                className="px-4 py-2.5 rounded-xl bg-card/50 text-muted-foreground font-mono text-sm hover:bg-primary/10 hover:text-primary border border-border/50 transition-all"
              >
                ₹{quickAmount}
              </motion.button>
            ))}
          </div>
        </motion.div>
      )}

      {/* Micro-Decision Intervention Bottom Sheet */}
      <AnimatePresence>
        {showMicroIntervention && !isIncome && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-background/80 backdrop-blur-md z-40"
            onClick={() => setShowMicroIntervention(false)}
          >
            <motion.div
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              onClick={(e) => e.stopPropagation()}
              className="absolute bottom-0 left-0 right-0 bg-card rounded-t-3xl shadow-2xl border-t border-border/50"
            >
              {/* Drag Handle */}
              <div className="flex justify-center pt-3 pb-2">
                <div className="w-10 h-1 bg-muted rounded-full" />
              </div>
              
              <div className="px-6 pb-8">
                {/* Header */}
                <div className="flex items-center justify-between mb-5">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-accent p-[1px]">
                      <div className="w-full h-full rounded-xl bg-card flex items-center justify-center">
                        <Brain className="w-5 h-5 text-primary" />
                      </div>
                    </div>
                    <div>
                      <p className="text-xs uppercase tracking-wider text-primary font-semibold">Quick Insight</p>
                      <p className="text-sm text-muted-foreground">A gentle thought</p>
                    </div>
                  </div>
                  <button
                    onClick={() => setShowMicroIntervention(false)}
                    className="w-9 h-9 rounded-xl bg-muted/50 flex items-center justify-center hover:bg-muted transition-colors"
                  >
                    <X className="w-4 h-4 text-muted-foreground" />
                  </button>
                </div>

                {/* Yearly Impact */}
                <Card className="p-4 mb-4 bg-warning/5 border-warning/20">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-warning/20 flex items-center justify-center shrink-0">
                      <TrendingDown className="w-5 h-5 text-warning" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">
                        If you repeat this {weeklyFrequency}x/week
                      </p>
                      <p className="font-bold text-foreground font-mono">
                        ₹{yearlyImpact.toLocaleString("en-IN")}/year
                      </p>
                    </div>
                  </div>
                </Card>

                {/* Goal Impact */}
                {primaryGoal && goalImpactMonths > 0 && (
                  <Card className="p-4 mb-5 bg-primary/5 border-primary/20">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center shrink-0">
                        <Target className="w-5 h-5 text-primary" />
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Impact on {primaryGoal.name}</p>
                        <p className="font-medium text-foreground">
                          Could delay by ~{goalImpactMonths} months
                        </p>
                      </div>
                    </div>
                  </Card>
                )}

                {/* Reduction Options */}
                <div className="mb-6">
                  <p className="text-xs uppercase tracking-wider text-muted-foreground font-semibold mb-3">
                    What if you reduced this?
                  </p>
                  <div className="flex gap-2">
                    {[10, 20, 30].map((percent) => (
                      <motion.button
                        key={percent}
                        onClick={() => handleReduceAmount(percent)}
                        whileTap={{ scale: 0.95 }}
                        className={`flex-1 py-3.5 rounded-xl text-sm font-semibold transition-all ${
                          reducedAmount === Math.round(numericAmount * (percent / 100))
                            ? "bg-gradient-to-r from-success to-primary text-success-foreground glow-sm"
                            : "bg-muted/50 text-muted-foreground border border-border/50 hover:border-success/30 hover:text-success"
                        }`}
                      >
                        -{percent}%
                      </motion.button>
                    ))}
                  </div>
                  <AnimatePresence>
                    {reducedAmount > 0 && (
                      <motion.p
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="text-center text-sm text-success mt-3 font-medium font-mono"
                      >
                        You&apos;d save ₹{reducedAmount.toLocaleString("en-IN")} right now
                      </motion.p>
                    )}
                  </AnimatePresence>
                </div>

                {/* Action Buttons */}
                <div className="space-y-3">
                  <Button
                    onClick={() => {
                      setShowMicroIntervention(false)
                      if (reducedAmount > 0) {
                        handleSave()
                      }
                    }}
                    className="w-full py-6 bg-gradient-to-r from-primary to-accent hover:opacity-90 disabled:opacity-40 font-semibold"
                    disabled={reducedAmount === 0}
                  >
                    {reducedAmount > 0 
                      ? `Save ₹${(numericAmount - reducedAmount).toLocaleString("en-IN")} Instead`
                      : "Choose a reduction above"
                    }
                  </Button>
                  
                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      className="flex-1 py-5 border-success/30 text-success hover:bg-success/10"
                      onClick={handleSkipExpense}
                    >
                      Skip Entirely
                    </Button>
                    <Button
                      variant="ghost"
                      className="flex-1 py-5 text-muted-foreground hover:text-foreground"
                      onClick={() => {
                        setShowMicroIntervention(false)
                        setReducedAmount(0)
                      }}
                    >
                      I Need This
                    </Button>
                  </div>
                </div>

                {/* Supportive Message */}
                <p className="text-center text-xs text-muted-foreground mt-5">
                  No judgment here — just helping you see the bigger picture
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
