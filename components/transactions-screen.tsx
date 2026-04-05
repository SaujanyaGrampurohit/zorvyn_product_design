"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { useApp } from "@/lib/app-context"
import { Card } from "@/components/ui/card"
import { UtensilsCrossed, ShoppingBag, Car, Tv, Zap, Briefcase, MoreHorizontal } from "lucide-react"

const categoryIcons: Record<string, typeof UtensilsCrossed> = {
  "Food & Dining": UtensilsCrossed,
  "Shopping": ShoppingBag,
  "Transport": Car,
  "Subscriptions": Tv,
  "Utilities": Zap,
  "Salary": Briefcase,
}

const categoryColors: Record<string, string> = {
  "Food & Dining": "bg-orange-100 text-orange-600 dark:bg-orange-900/30 dark:text-orange-400",
  "Shopping": "bg-pink-100 text-pink-600 dark:bg-pink-900/30 dark:text-pink-400",
  "Transport": "bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400",
  "Subscriptions": "bg-purple-100 text-purple-600 dark:bg-purple-900/30 dark:text-purple-400",
  "Utilities": "bg-yellow-100 text-yellow-600 dark:bg-yellow-900/30 dark:text-yellow-400",
  "Salary": "bg-green-100 text-green-600 dark:bg-green-900/30 dark:text-green-400",
}

type FilterType = "all" | "expense" | "income"

export function TransactionsScreen() {
  const { transactions } = useApp()
  const [filter, setFilter] = useState<FilterType>("all")

  const filteredTransactions = transactions.filter((t) => {
    if (filter === "all") return true
    return t.type === filter
  })

  const groupedByDate = filteredTransactions.reduce((acc, t) => {
    const date = t.date
    if (!acc[date]) acc[date] = []
    acc[date].push(t)
    return acc
  }, {} as Record<string, typeof transactions>)

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr)
    const today = new Date()
    const yesterday = new Date(today)
    yesterday.setDate(yesterday.getDate() - 1)

    if (dateStr === today.toISOString().split("T")[0]) return "Today"
    if (dateStr === yesterday.toISOString().split("T")[0]) return "Yesterday"
    
    return date.toLocaleDateString("en-IN", { weekday: "long", month: "short", day: "numeric" })
  }

  const totalExpenses = transactions
    .filter((t) => t.type === "expense")
    .reduce((sum, t) => sum + t.amount, 0)

  const totalIncome = transactions
    .filter((t) => t.type === "income")
    .reduce((sum, t) => sum + t.amount, 0)

  return (
    <div className="min-h-screen bg-background pb-24">
      {/* Header */}
      <div className="px-6 pt-8 pb-4">
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="text-2xl font-bold text-foreground mb-1">Your Money</h1>
          <p className="text-muted-foreground">Track where it goes</p>
        </motion.div>
      </div>

      {/* Summary Cards */}
      <motion.div
        className="px-6 mb-6"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        <div className="flex gap-3">
          <Card className="flex-1 p-4 bg-success/10 border-success/20">
            <p className="text-xs text-muted-foreground mb-1">Total Income</p>
            <p className="text-lg font-bold text-success">+₹{totalIncome.toLocaleString("en-IN")}</p>
          </Card>
          <Card className="flex-1 p-4 bg-destructive/10 border-destructive/20">
            <p className="text-xs text-muted-foreground mb-1">Total Spent</p>
            <p className="text-lg font-bold text-destructive">-₹{totalExpenses.toLocaleString("en-IN")}</p>
          </Card>
        </div>
      </motion.div>

      {/* Filter Pills */}
      <motion.div
        className="px-6 mb-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
      >
        <div className="flex gap-2">
          {(["all", "expense", "income"] as FilterType[]).map((type) => (
            <button
              key={type}
              onClick={() => setFilter(type)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                filter === type
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted text-muted-foreground hover:bg-muted/80"
              }`}
            >
              {type === "all" ? "All" : type === "expense" ? "Expenses" : "Income"}
            </button>
          ))}
        </div>
      </motion.div>

      {/* Transaction List */}
      <div className="px-6">
        <AnimatePresence mode="popLayout">
          {Object.entries(groupedByDate)
            .sort((a, b) => new Date(b[0]).getTime() - new Date(a[0]).getTime())
            .map(([date, dayTransactions], groupIndex) => (
              <motion.div
                key={date}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ delay: groupIndex * 0.05 }}
                className="mb-6"
              >
                <h3 className="text-sm font-medium text-muted-foreground mb-3">
                  {formatDate(date)}
                </h3>
                <Card className="divide-y divide-border overflow-hidden">
                  {dayTransactions.map((transaction, index) => {
                    const Icon = categoryIcons[transaction.category] || MoreHorizontal
                    const colorClass = categoryColors[transaction.category] || "bg-muted text-muted-foreground"
                    
                    return (
                      <motion.div
                        key={transaction.id}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: groupIndex * 0.05 + index * 0.03 }}
                        className="p-4 flex items-center gap-4"
                      >
                        <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${colorClass}`}>
                          <Icon className="w-5 h-5" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="font-medium text-foreground truncate">{transaction.description}</p>
                          <p className="text-sm text-muted-foreground">{transaction.category}</p>
                        </div>
                        <p className={`font-semibold whitespace-nowrap ${
                          transaction.type === "income" ? "text-success" : "text-foreground"
                        }`}>
                          {transaction.type === "income" ? "+" : "-"}₹{transaction.amount.toLocaleString("en-IN")}
                        </p>
                      </motion.div>
                    )
                  })}
                </Card>
              </motion.div>
            ))}
        </AnimatePresence>
      </div>
    </div>
  )
}
