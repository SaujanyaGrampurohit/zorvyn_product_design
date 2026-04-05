"use client"

import { useState } from "react"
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
  Check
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
  const { setScreen, addTransaction, setPendingExpense } = useApp()
  const [amount, setAmount] = useState("")
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null)
  const [description, setDescription] = useState("")
  const [showSuccess, setShowSuccess] = useState(false)

  const selectedCategoryData = categories.find((c) => c.id === selectedCategory)
  const isIncome = selectedCategory === "income"

  const handleSave = () => {
    if (!amount || !selectedCategory) return

    addTransaction({
      amount: parseFloat(amount),
      category: selectedCategoryData?.name || "Other",
      description: description || selectedCategoryData?.name || "Transaction",
      date: new Date().toISOString().split("T")[0],
      type: isIncome ? "income" : "expense",
    })

    setShowSuccess(true)
    setTimeout(() => {
      setScreen("transactions")
    }, 1500)
  }

  const handleSimulate = () => {
    if (!amount || !selectedCategory) return
    
    setPendingExpense({
      amount: parseFloat(amount),
      category: selectedCategoryData?.name || "Other",
      description: description || selectedCategoryData?.name || "Transaction",
    })
    setScreen("simulator")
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
              <div className="w-20 h-20 rounded-full bg-success/20 flex items-center justify-center mx-auto mb-4">
                <Check className="w-10 h-10 text-success" />
              </div>
              <p className="text-xl font-bold text-foreground">Saved!</p>
              <p className="text-muted-foreground">Transaction recorded</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Amount Input */}
      <motion.div
        className="px-6 mb-8"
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
              onChange={(e) => setAmount(e.target.value)}
              className="text-4xl font-bold text-center border-0 bg-transparent p-0 h-auto focus-visible:ring-0 max-w-[200px]"
              autoFocus
            />
          </div>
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
            {isIncome ? "Add Income" : "Save Expense"}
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
        
        {!isIncome && amount && parseFloat(amount) > 500 && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="text-center text-sm text-muted-foreground mt-4"
          >
            Curious how this affects your goals? Tap &quot;See Future Impact&quot;
          </motion.p>
        )}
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
    </div>
  )
}
