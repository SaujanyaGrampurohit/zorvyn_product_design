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
    <div className="max-w-lg mx-auto min-h-screen bg-background relative">
      <AnimatePresence mode="wait">
        <motion.div
          key={screen}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.2 }}
        >
          {renderScreen()}
        </motion.div>
      </AnimatePresence>
      
      {showBottomNav && <BottomNav />}
    </div>
  )
}
