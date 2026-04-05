"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { useApp } from "@/lib/app-context"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Slider } from "@/components/ui/slider"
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
  X,
  ChevronDown
} from "lucide-react"

const categories = [
  { id: "food", name: "Food & Dining", icon: UtensilsCrossed, color: "bg-orange-100 text-orange-600 dark:bg-orange-900/30 dark:text-orange-400" },
  { id: "shopping", name: "Shopping", icon: ShoppingBag, color: "bg-pink-100 text-pink-600 dark:bg-pink-900/30 dark:text-pink-400" },
  { id: "transport", name: "Transport", icon: Car, color: "bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400" },
  { id: "subscriptions", name: "Subscriptions", icon: Tv, color: "bg-purple-100 text-purple-600 dark:bg-purple-900/30 dark:text-purple-400" },
  { id: "utilities", name: "Utilities", icon: Zap, color: "bg-yellow-100 text-yellow-600 dark:bg-yellow-900/30 dark:text-yellow-400" },
  { id: "income", name: "Income", icon: Briefcase, color: "bg-green-100 text-green-600 dark:bg-green-900/30 dark:text-green-400" },
  { id: "other", name: "Other", icon: MoreHorizontal, color: "bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400" },
]

export function AddExpenseScreen() {
  const { 
    setScreen, 
    addTransaction, 
    setPendingExpense, 
    goals,
    user,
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
    <div className="min-h-screen bg-background pb-24">
      {/* Header */}
      <div className="px-6 pt-8 pb-4">
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center gap-4"
        >
          <button
            onClick={() => setScreen("home")}
            className="w-10 h-10 rounded-full bg-muted flex items-center justify-center"
          >
            <ArrowLeft className="w-5 h-5 text-foreground" />
          </button>
          <div>
            <h1 className="text-xl font-bold text-foreground">Add Transaction</h1>
            <p className="text-sm text-muted-foreground">Track your money flow</p>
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
              <div className={`w-20 h-20 rounded-full ${reducedAmount > 0 ? "bg-success/20" : "bg-primary/20"} flex items-center justify-center mx-auto mb-4`}>
                <Check className={`w-10 h-10 ${reducedAmount > 0 ? "text-success" : "text-primary"}`} />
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
        <Card className="p-6 text-center">
          <p className="text-sm text-muted-foreground mb-2">Enter amount</p>
          <div className="flex items-center justify-center gap-2">
            <span className="text-3xl text-muted-foreground">₹</span>
            <Input
              type="number"
              placeholder="0"
              value={amount}
              onChange={(e) => {
                setAmount(e.target.value)
                setReducedAmount(0)
                setShowSmartSave(false)
              }}
              className="text-4xl font-bold text-center border-0 bg-transparent p-0 h-auto focus-visible:ring-0 max-w-[200px]"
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
                className="mt-4 p-3 bg-success/10 rounded-xl"
              >
                <p className="text-sm text-success font-medium">
                  Smart saving: ₹{reducedAmount.toLocaleString("en-IN")}
                </p>
                <p className="text-xs text-muted-foreground mt-1">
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
        <h3 className="text-sm font-medium text-muted-foreground mb-3">Category</h3>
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
                onClick={() => setSelectedCategory(category.id)}
                className={`p-3 rounded-xl flex flex-col items-center gap-2 transition-all ${
                  isSelected
                    ? "bg-primary/10 ring-2 ring-primary"
                    : "bg-card hover:bg-muted"
                }`}
              >
                <div className={`w-10 h-10 rounded-xl ${category.color} flex items-center justify-center`}>
                  <Icon className="w-5 h-5" />
                </div>
                <span className="text-xs font-medium text-foreground truncate w-full text-center">
                  {category.name.split(" ")[0]}
                </span>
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
        <h3 className="text-sm font-medium text-muted-foreground mb-3">Note (optional)</h3>
        <Input
          placeholder="What was this for?"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="bg-card"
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
            className="w-full py-6"
          >
            {isIncome ? "Add Income" : reducedAmount > 0 ? `Save ₹${(numericAmount - reducedAmount).toLocaleString("en-IN")}` : "Save Expense"}
          </Button>
          
          {!isIncome && amount && selectedCategory && (
            <Button
              onClick={handleSimulate}
              variant="outline"
              className="w-full py-6 border-primary/30 text-primary hover:bg-primary/5"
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
          <p className="text-sm text-muted-foreground mb-3 text-center">Quick amounts</p>
          <div className="flex justify-center gap-3">
            {[100, 500, 1000, 2000].map((quickAmount) => (
              <button
                key={quickAmount}
                onClick={() => setAmount(quickAmount.toString())}
                className="px-4 py-2 rounded-full bg-muted text-muted-foreground hover:bg-primary/10 hover:text-primary transition-colors"
              >
                ₹{quickAmount}
              </button>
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
            className="fixed inset-0 bg-foreground/30 backdrop-blur-sm z-40"
            onClick={() => setShowMicroIntervention(false)}
          >
            <motion.div
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              onClick={(e) => e.stopPropagation()}
              className="absolute bottom-0 left-0 right-0 bg-card rounded-t-3xl shadow-2xl"
            >
              {/* Drag Handle */}
              <div className="flex justify-center pt-3 pb-2">
                <div className="w-10 h-1 bg-muted-foreground/30 rounded-full" />
              </div>
              
              <div className="px-6 pb-8">
                {/* Header */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <Brain className="w-5 h-5 text-primary" />
                    <span className="font-semibold text-foreground">Quick Insight</span>
                  </div>
                  <button
                    onClick={() => setShowMicroIntervention(false)}
                    className="w-8 h-8 rounded-full bg-muted flex items-center justify-center"
                  >
                    <X className="w-4 h-4 text-muted-foreground" />
                  </button>
                </div>

                {/* Yearly Impact */}
                <Card className="p-4 mb-4 bg-warning/5 border-warning/20">
                  <div className="flex items-center gap-3">
                    <TrendingDown className="w-5 h-5 text-warning" />
                    <div>
                      <p className="text-sm text-muted-foreground">
                        If you repeat this {weeklyFrequency}x/week
                      </p>
                      <p className="font-bold text-foreground">
                        ₹{yearlyImpact.toLocaleString("en-IN")}/year
                      </p>
                    </div>
                  </div>
                </Card>

                {/* Goal Impact */}
                {primaryGoal && goalImpactMonths > 0 && (
                  <Card className="p-4 mb-4 bg-primary/5 border-primary/20">
                    <div className="flex items-center gap-3">
                      <Target className="w-5 h-5 text-primary" />
                      <div>
                        <p className="text-sm text-muted-foreground">Impact on {primaryGoal.name}</p>
                        <p className="font-medium text-foreground">
                          Could delay by ~{goalImpactMonths} months
                        </p>
                      </div>
                    </div>
                  </Card>
                )}

                {/* Reduction Slider */}
                <div className="mb-6">
                  <p className="text-sm font-medium text-foreground mb-3">
                    What if you reduced this?
                  </p>
                  <div className="flex gap-2">
                    {[10, 20, 30].map((percent) => (
                      <button
                        key={percent}
                        onClick={() => handleReduceAmount(percent)}
                        className={`flex-1 py-3 rounded-xl text-sm font-medium transition-all ${
                          reducedAmount === Math.round(numericAmount * (percent / 100))
                            ? "bg-success text-success-foreground"
                            : "bg-muted text-muted-foreground hover:bg-success/10 hover:text-success"
                        }`}
                      >
                        -{percent}%
                      </button>
                    ))}
                  </div>
                  {reducedAmount > 0 && (
                    <motion.p
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="text-center text-sm text-success mt-3"
                    >
                      You&apos;d save ₹{reducedAmount.toLocaleString("en-IN")} right now
                    </motion.p>
                  )}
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
                    className="w-full py-6"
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
                      className="flex-1 py-5"
                      onClick={handleSkipExpense}
                    >
                      Skip Entirely
                    </Button>
                    <Button
                      variant="ghost"
                      className="flex-1 py-5 text-muted-foreground"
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
                <p className="text-center text-xs text-muted-foreground mt-4">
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
