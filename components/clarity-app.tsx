"use client"

import { useApp } from "@/lib/app-context"
import { Onboarding } from "@/components/onboarding"
import { HomeDashboard } from "@/components/home-dashboard"
import { TransactionsScreen } from "@/components/transactions-screen"
import { GoalsScreen } from "@/components/goals-screen"
import { InsightsScreen } from "@/components/insights-screen"
import { ProfileScreen } from "@/components/profile-screen"
import { FutureSimulator } from "@/components/future-simulator"
import { AddExpenseScreen } from "@/components/add-expense-screen"
import { BottomNav } from "@/components/bottom-nav"
import { AnimatePresence, motion } from "framer-motion"

export function ClarityApp() {
  const { screen, user } = useApp()

  // Show onboarding if not complete
  if (!user.onboardingComplete) {
    return <Onboarding />
  }

  const renderScreen = () => {
    switch (screen) {
      case "home":
        return <HomeDashboard />
      case "transactions":
        return <TransactionsScreen />
      case "goals":
        return <GoalsScreen />
      case "insights":
        return <InsightsScreen />
      case "profile":
        return <ProfileScreen />
      case "simulator":
        return <FutureSimulator />
      case "add-expense":
        return <AddExpenseScreen />
      default:
        return <HomeDashboard />
    }
  }

  const showBottomNav = !["simulator", "add-expense", "onboarding"].includes(screen)

  return (
    <div className="max-w-lg mx-auto min-h-screen bg-background relative overflow-hidden">
      {/* Premium ambient background */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <motion.div
          className="absolute -top-40 -left-40 w-80 h-80 rounded-full bg-primary/5 blur-3xl"
          animate={{
            x: [0, 30, 0],
            y: [0, 20, 0],
          }}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute -bottom-40 -right-40 w-96 h-96 rounded-full bg-accent/5 blur-3xl"
          animate={{
            x: [0, -20, 0],
            y: [0, -30, 0],
          }}
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={screen}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-10"
        >
          {renderScreen()}
        </motion.div>
      </AnimatePresence>
      
      {showBottomNav && <BottomNav />}
    </div>
  )
}
