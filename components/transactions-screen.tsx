"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { useApp } from "@/lib/app-context"
import { Card } from "@/components/ui/card"
import { UtensilsCrossed, ShoppingBag, Car, Tv, Zap, Briefcase, MoreHorizontal, TrendingUp, TrendingDown, Search } from "lucide-react"
import { Input } from "@/components/ui/input"

const categoryIcons: Record<string, typeof UtensilsCrossed> = {
  "Food & Dining": UtensilsCrossed,
  "Shopping": ShoppingBag,
  "Transport": Car,
  "Subscriptions": Tv,
  "Utilities": Zap,
  "Salary": Briefcase,
}

const categoryGradients: Record<string, string> = {
  "Food & Dining": "from-orange-500 to-red-500",
  "Shopping": "from-pink-500 to-rose-500",
  "Transport": "from-blue-500 to-cyan-500",
  "Subscriptions": "from-purple-500 to-violet-500",
  "Utilities": "from-yellow-500 to-amber-500",
  "Salary": "from-emerald-500 to-teal-500",
}

type FilterType = "all" | "expense" | "income"

export function TransactionsScreen() {
  const { transactions } = useApp()
  const [filter, setFilter] = useState<FilterType>("all")
  const [searchQuery, setSearchQuery] = useState("")

  const filteredTransactions = transactions.filter((t) => {
    const matchesFilter = filter === "all" || t.type === filter
    const matchesSearch = t.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          t.category.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesFilter && matchesSearch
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
          <p className="text-xs uppercase tracking-wider text-primary font-semibold mb-1">Transactions</p>
          <h1 className="text-2xl font-bold text-foreground mb-1">Your Money</h1>
          <p className="text-sm text-muted-foreground">Track where every rupee goes</p>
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
          <div className="relative flex-1">
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-success/30 to-transparent blur-xl" />
            <Card className="relative p-4 bg-card/80 backdrop-blur-sm border-success/20">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-8 h-8 rounded-lg bg-success/20 flex items-center justify-center">
                  <TrendingUp className="w-4 h-4 text-success" />
                </div>
                <span className="text-xs uppercase tracking-wider text-muted-foreground font-semibold">Income</span>
              </div>
              <p className="text-xl font-bold text-success font-mono">+₹{totalIncome.toLocaleString("en-IN")}</p>
            </Card>
          </div>
          <div className="relative flex-1">
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-destructive/30 to-transparent blur-xl" />
            <Card className="relative p-4 bg-card/80 backdrop-blur-sm border-destructive/20">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-8 h-8 rounded-lg bg-destructive/20 flex items-center justify-center">
                  <TrendingDown className="w-4 h-4 text-destructive" />
                </div>
                <span className="text-xs uppercase tracking-wider text-muted-foreground font-semibold">Spent</span>
              </div>
              <p className="text-xl font-bold text-foreground font-mono">-₹{totalExpenses.toLocaleString("en-IN")}</p>
            </Card>
          </div>
        </div>
      </motion.div>

      {/* Search */}
      <motion.div
        className="px-6 mb-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.15 }}
      >
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Search transactions..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 bg-card/50 border-border/50 backdrop-blur-sm"
          />
        </div>
      </motion.div>

      {/* Filter Pills */}
      <motion.div
        className="px-6 mb-6"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
      >
        <div className="flex gap-2">
          {(["all", "expense", "income"] as FilterType[]).map((type) => (
            <motion.button
              key={type}
              onClick={() => setFilter(type)}
              whileTap={{ scale: 0.95 }}
              className={`relative px-4 py-2.5 rounded-xl text-sm font-medium transition-all ${
                filter === type
                  ? "text-primary-foreground"
                  : "text-muted-foreground bg-card/50 border border-border/50 hover:border-primary/30"
              }`}
            >
              {filter === type && (
                <motion.div
                  layoutId="filter-active"
                  className="absolute inset-0 bg-gradient-to-r from-primary to-accent rounded-xl"
                  transition={{ type: "spring", stiffness: 400, damping: 30 }}
                />
              )}
              <span className="relative z-10">
                {type === "all" ? "All" : type === "expense" ? "Expenses" : "Income"}
              </span>
            </motion.button>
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
                <h3 className="text-xs uppercase tracking-wider text-muted-foreground font-semibold mb-3">
                  {formatDate(date)}
                </h3>
                <Card className="overflow-hidden bg-card/80 backdrop-blur-sm divide-y divide-border/50">
                  {dayTransactions.map((transaction, index) => {
                    const Icon = categoryIcons[transaction.category] || MoreHorizontal
                    const gradient = categoryGradients[transaction.category] || "from-muted to-muted-foreground"
                    
                    return (
                      <motion.div
                        key={transaction.id}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: groupIndex * 0.05 + index * 0.03 }}
                        className="p-4 flex items-center gap-4 hover:bg-muted/30 transition-colors"
                      >
                        <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${gradient} p-[1px]`}>
                          <div className="w-full h-full rounded-xl bg-card flex items-center justify-center">
                            <Icon className="w-5 h-5 text-foreground" />
                          </div>
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="font-medium text-foreground truncate">{transaction.description}</p>
                          <p className="text-xs text-muted-foreground">{transaction.category}</p>
                        </div>
                        <p className={`font-bold font-mono whitespace-nowrap ${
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

        {Object.keys(groupedByDate).length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-12"
          >
            <div className="w-16 h-16 rounded-2xl bg-muted/50 flex items-center justify-center mx-auto mb-4">
              <Search className="w-8 h-8 text-muted-foreground" />
            </div>
            <p className="text-muted-foreground">No transactions found</p>
          </motion.div>
        )}
      </div>
    </div>
  )
}
