"use client"

import { motion } from "framer-motion"
import { useApp } from "@/lib/app-context"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { User, Bell, Shield, Moon, HelpCircle, LogOut, ChevronRight, Sparkles, Target, Award, Zap } from "lucide-react"

export function ProfileScreen() {
  const { user, transactions, goals, setScreen, setUser, gamification } = useApp()

  const totalSaved = goals.reduce((sum, g) => sum + g.current, 0)
  const goalsCompleted = goals.filter((g) => g.current >= g.target).length
  const totalTransactions = transactions.length

  const handleLogout = () => {
    setUser({
      name: "",
      monthlyIncome: 0,
      savingsGoal: 20,
      onboardingComplete: false,
    })
    setScreen("onboarding")
  }

  const menuItems = [
    { icon: Bell, label: "Notifications", description: "Manage your alerts", gradient: "from-blue-500 to-cyan-500" },
    { icon: Shield, label: "Privacy & Security", description: "Keep your data safe", gradient: "from-emerald-500 to-teal-500" },
    { icon: Moon, label: "Appearance", description: "Light & dark mode", gradient: "from-purple-500 to-violet-500" },
    { icon: HelpCircle, label: "Help & Support", description: "Get assistance", gradient: "from-orange-500 to-red-500" },
  ]

  return (
    <div className="min-h-screen bg-background pb-28 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-grid opacity-20 pointer-events-none" />
      <div className="absolute inset-0 bg-radial pointer-events-none" />
      
      {/* Header */}
      <div className="relative px-6 pt-10 pb-6">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center gap-4"
        >
          <div className="relative">
            <div className="absolute inset-0 rounded-full bg-gradient-to-br from-primary to-accent opacity-30 blur-lg" />
            <div className="relative w-18 h-18 rounded-full bg-gradient-to-br from-primary to-accent p-[2px]">
              <div className="w-full h-full rounded-full bg-card flex items-center justify-center">
                <User className="w-8 h-8 text-primary" />
              </div>
            </div>
          </div>
          <div>
            <p className="text-xs uppercase tracking-wider text-primary font-semibold mb-1">Welcome back</p>
            <h1 className="text-xl font-bold text-foreground">{user.name || "Guest"}</h1>
            <p className="text-sm text-muted-foreground">Member since April 2026</p>
          </div>
        </motion.div>
      </div>

      {/* Stats Cards */}
      <motion.div
        className="px-6 mb-6"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        <div className="grid grid-cols-3 gap-3">
          <motion.div whileHover={{ scale: 1.02 }}>
            <Card className="p-4 text-center bg-card/80 backdrop-blur-sm border-border/50">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-success to-primary p-[1px] mx-auto mb-2">
                <div className="w-full h-full rounded-xl bg-card flex items-center justify-center">
                  <Sparkles className="w-5 h-5 text-success" />
                </div>
              </div>
              <p className="text-lg font-bold text-foreground font-mono">₹{(totalSaved / 1000).toFixed(0)}K</p>
              <p className="text-[10px] uppercase tracking-wider text-muted-foreground font-semibold">Total Saved</p>
            </Card>
          </motion.div>
          <motion.div whileHover={{ scale: 1.02 }}>
            <Card className="p-4 text-center bg-card/80 backdrop-blur-sm border-border/50">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-accent p-[1px] mx-auto mb-2">
                <div className="w-full h-full rounded-xl bg-card flex items-center justify-center">
                  <Target className="w-5 h-5 text-primary" />
                </div>
              </div>
              <p className="text-lg font-bold text-foreground font-mono">{goalsCompleted}/{goals.length}</p>
              <p className="text-[10px] uppercase tracking-wider text-muted-foreground font-semibold">Goals Done</p>
            </Card>
          </motion.div>
          <motion.div whileHover={{ scale: 1.02 }}>
            <Card className="p-4 text-center bg-card/80 backdrop-blur-sm border-border/50">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-warning to-accent p-[1px] mx-auto mb-2">
                <div className="w-full h-full rounded-xl bg-card flex items-center justify-center">
                  <Award className="w-5 h-5 text-warning" />
                </div>
              </div>
              <p className="text-lg font-bold text-foreground font-mono">{gamification.futureYouScore}</p>
              <p className="text-[10px] uppercase tracking-wider text-muted-foreground font-semibold">Future Score</p>
            </Card>
          </motion.div>
        </div>
      </motion.div>

      {/* Financial Profile */}
      <motion.div
        className="px-6 mb-6"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <h3 className="text-xs uppercase tracking-wider text-muted-foreground font-semibold mb-3">Your Financial Profile</h3>
        <Card className="p-5 bg-card/80 backdrop-blur-sm border-border/50">
          <div className="flex items-center justify-between py-3 border-b border-border/50">
            <span className="text-sm text-muted-foreground">Monthly Income</span>
            <span className="font-medium text-foreground font-mono">₹{user.monthlyIncome.toLocaleString("en-IN")}</span>
          </div>
          <div className="flex items-center justify-between py-3 border-b border-border/50">
            <span className="text-sm text-muted-foreground">Savings Goal</span>
            <span className="font-medium text-foreground font-mono">{user.savingsGoal}% of income</span>
          </div>
          <div className="flex items-center justify-between py-3">
            <span className="text-sm text-muted-foreground">Target Monthly Savings</span>
            <span className="font-medium text-success font-mono">
              ₹{((user.monthlyIncome * user.savingsGoal) / 100).toLocaleString("en-IN")}
            </span>
          </div>
        </Card>
      </motion.div>

      {/* Menu Items */}
      <motion.div
        className="px-6 mb-6"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        <h3 className="text-xs uppercase tracking-wider text-muted-foreground font-semibold mb-3">Settings</h3>
        <Card className="divide-y divide-border/50 bg-card/80 backdrop-blur-sm overflow-hidden">
          {menuItems.map((item, index) => {
            const Icon = item.icon
            return (
              <motion.button
                key={item.label}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 + index * 0.05 }}
                className="w-full p-4 flex items-center gap-4 hover:bg-muted/30 transition-colors"
              >
                <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${item.gradient} p-[1px]`}>
                  <div className="w-full h-full rounded-xl bg-card flex items-center justify-center">
                    <Icon className="w-5 h-5 text-foreground" />
                  </div>
                </div>
                <div className="flex-1 text-left">
                  <p className="font-medium text-foreground">{item.label}</p>
                  <p className="text-xs text-muted-foreground">{item.description}</p>
                </div>
                <ChevronRight className="w-5 h-5 text-muted-foreground" />
              </motion.button>
            )
          })}
        </Card>
      </motion.div>

      {/* Logout */}
      <motion.div
        className="px-6"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
      >
        <Button
          variant="outline"
          className="w-full border-destructive/30 text-destructive hover:text-destructive hover:bg-destructive/10 hover:border-destructive/50 transition-colors"
          onClick={handleLogout}
        >
          <LogOut className="w-4 h-4 mr-2" />
          Sign Out
        </Button>
      </motion.div>

      {/* App Info */}
      <motion.div
        className="px-6 mt-8 text-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
      >
        <div className="flex items-center justify-center gap-2 mb-2">
          <Zap className="w-4 h-4 text-primary" />
          <p className="text-sm text-foreground font-semibold">Clarity v1.0</p>
        </div>
        <p className="text-xs text-muted-foreground">Made with care for your financial wellbeing</p>
      </motion.div>
    </div>
  )
}
