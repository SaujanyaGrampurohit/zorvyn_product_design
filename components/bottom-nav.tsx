"use client"

import { motion } from "framer-motion"
import { useApp, Screen } from "@/lib/app-context"
import { Home, Receipt, Target, Lightbulb, User, Plus } from "lucide-react"

const navItems: { icon: typeof Home; label: string; screen: Screen }[] = [
  { icon: Home, label: "Home", screen: "home" },
  { icon: Receipt, label: "Money", screen: "transactions" },
  { icon: Target, label: "Goals", screen: "goals" },
  { icon: Lightbulb, label: "Insights", screen: "insights" },
  { icon: User, label: "Profile", screen: "profile" },
]

export function BottomNav() {
  const { screen, setScreen, setPendingExpense } = useApp()

  const handleAddExpense = () => {
    setPendingExpense(null)
    setScreen("add-expense")
  }

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-card/95 backdrop-blur-lg border-t border-border safe-area-bottom">
      <div className="max-w-lg mx-auto flex items-center justify-around px-2 py-2">
        {navItems.slice(0, 2).map((item) => (
          <NavItem
            key={item.screen}
            icon={item.icon}
            label={item.label}
            isActive={screen === item.screen}
            onClick={() => setScreen(item.screen)}
          />
        ))}
        
        {/* Central Add Button */}
        <motion.button
          whileTap={{ scale: 0.9 }}
          onClick={handleAddExpense}
          className="relative -mt-6 w-14 h-14 bg-primary rounded-full flex items-center justify-center shadow-lg shadow-primary/30"
        >
          <Plus className="w-6 h-6 text-primary-foreground" />
        </motion.button>
        
        {navItems.slice(2).map((item) => (
          <NavItem
            key={item.screen}
            icon={item.icon}
            label={item.label}
            isActive={screen === item.screen}
            onClick={() => setScreen(item.screen)}
          />
        ))}
      </div>
    </nav>
  )
}

function NavItem({
  icon: Icon,
  label,
  isActive,
  onClick,
}: {
  icon: typeof Home
  label: string
  isActive: boolean
  onClick: () => void
}) {
  return (
    <motion.button
      whileTap={{ scale: 0.95 }}
      onClick={onClick}
      className={`flex flex-col items-center gap-1 px-3 py-2 rounded-xl transition-colors ${
        isActive ? "text-primary" : "text-muted-foreground"
      }`}
    >
      <Icon className={`w-5 h-5 ${isActive ? "stroke-[2.5]" : ""}`} />
      <span className="text-xs font-medium">{label}</span>
      {isActive && (
        <motion.div
          layoutId="nav-indicator"
          className="absolute bottom-0 w-1 h-1 rounded-full bg-primary"
          transition={{ type: "spring", stiffness: 500, damping: 30 }}
        />
      )}
    </motion.button>
  )
}
