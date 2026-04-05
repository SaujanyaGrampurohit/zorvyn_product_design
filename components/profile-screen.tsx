"use client"

import { motion } from "framer-motion"
import { useApp } from "@/lib/app-context"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { User, Bell, Shield, Moon, HelpCircle, LogOut, ChevronRight, Sparkles, Target } from "lucide-react"

export function ProfileScreen() {
  const { user, transactions, goals, setScreen, setUser } = useApp()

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
    { icon: Bell, label: "Notifications", description: "Manage your alerts" },
    { icon: Shield, label: "Privacy & Security", description: "Keep your data safe" },
    { icon: Moon, label: "Appearance", description: "Light & dark mode" },
    { icon: HelpCircle, label: "Help & Support", description: "Get assistance" },
  ]

  return (
    <div className="min-h-screen bg-background pb-24">
      {/* Header */}
      <div className="px-6 pt-8 pb-6">
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center gap-4"
        >
          <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
            <User className="w-8 h-8 text-primary" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-foreground">{user.name || "Friend"}</h1>
            <p className="text-muted-foreground">Member since April 2026</p>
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
          <Card className="p-4 text-center">
            <div className="w-10 h-10 rounded-full bg-success/10 flex items-center justify-center mx-auto mb-2">
              <Sparkles className="w-5 h-5 text-success" />
            </div>
            <p className="text-lg font-bold text-foreground">₹{(totalSaved / 1000).toFixed(0)}K</p>
            <p className="text-xs text-muted-foreground">Total Saved</p>
          </Card>
          <Card className="p-4 text-center">
            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-2">
              <Target className="w-5 h-5 text-primary" />
            </div>
            <p className="text-lg font-bold text-foreground">{goalsCompleted}/{goals.length}</p>
            <p className="text-xs text-muted-foreground">Goals Done</p>
          </Card>
          <Card className="p-4 text-center">
            <div className="w-10 h-10 rounded-full bg-accent/30 flex items-center justify-center mx-auto mb-2">
              <User className="w-5 h-5 text-accent-foreground" />
            </div>
            <p className="text-lg font-bold text-foreground">{totalTransactions}</p>
            <p className="text-xs text-muted-foreground">Tracked</p>
          </Card>
        </div>
      </motion.div>

      {/* Financial Profile */}
      <motion.div
        className="px-6 mb-6"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <h3 className="text-sm font-medium text-muted-foreground mb-3">Your Financial Profile</h3>
        <Card className="p-4">
          <div className="flex items-center justify-between py-2 border-b border-border">
            <span className="text-muted-foreground">Monthly Income</span>
            <span className="font-medium text-foreground">₹{user.monthlyIncome.toLocaleString("en-IN")}</span>
          </div>
          <div className="flex items-center justify-between py-2 border-b border-border">
            <span className="text-muted-foreground">Savings Goal</span>
            <span className="font-medium text-foreground">{user.savingsGoal}% of income</span>
          </div>
          <div className="flex items-center justify-between py-2">
            <span className="text-muted-foreground">Target Monthly Savings</span>
            <span className="font-medium text-success">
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
        <h3 className="text-sm font-medium text-muted-foreground mb-3">Settings</h3>
        <Card className="divide-y divide-border">
          {menuItems.map((item, index) => {
            const Icon = item.icon
            return (
              <motion.button
                key={item.label}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 + index * 0.05 }}
                className="w-full p-4 flex items-center gap-4 hover:bg-muted/50 transition-colors"
              >
                <div className="w-10 h-10 rounded-xl bg-muted flex items-center justify-center">
                  <Icon className="w-5 h-5 text-muted-foreground" />
                </div>
                <div className="flex-1 text-left">
                  <p className="font-medium text-foreground">{item.label}</p>
                  <p className="text-sm text-muted-foreground">{item.description}</p>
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
          className="w-full text-destructive hover:text-destructive hover:bg-destructive/10"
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
        <p className="text-sm text-muted-foreground">Clarity v1.0</p>
        <p className="text-xs text-muted-foreground mt-1">Made with care for your financial wellbeing</p>
      </motion.div>
    </div>
  )
}
