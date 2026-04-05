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
    <nav className="fixed bottom-0 left-0 right-0 glass border-t-0 safe-area-bottom z-50">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
      <div className="max-w-lg mx-auto flex items-center justify-around px-2 py-3">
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
        <div className="relative -mt-8">
          <motion.div
            className="absolute inset-0 rounded-full bg-gradient-to-r from-primary to-accent blur-lg opacity-60"
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.4, 0.6, 0.4],
            }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.button
            whileTap={{ scale: 0.9 }}
            whileHover={{ scale: 1.05 }}
            onClick={handleAddExpense}
            className="relative w-14 h-14 bg-gradient-to-r from-primary to-accent rounded-full flex items-center justify-center shadow-lg"
          >
            <Plus className="w-6 h-6 text-primary-foreground" />
          </motion.button>
        </div>
        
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
      whileTap={{ scale: 0.9 }}
      onClick={onClick}
      className="relative flex flex-col items-center gap-1 px-4 py-2 rounded-xl transition-all"
    >
      <div className="relative">
        {isActive && (
          <motion.div
            layoutId="nav-glow"
            className="absolute inset-0 rounded-full bg-primary/20 blur-lg scale-150"
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
          />
        )}
        <Icon 
          className={`relative w-5 h-5 transition-colors ${
            isActive ? "text-primary stroke-[2.5]" : "text-muted-foreground"
          }`} 
        />
      </div>
      <span className={`text-[10px] font-medium transition-colors ${
        isActive ? "text-primary" : "text-muted-foreground"
      }`}>
        {label}
      </span>
      {isActive && (
        <motion.div
          layoutId="nav-indicator"
          className="absolute -bottom-1 w-1 h-1 rounded-full bg-primary"
          transition={{ type: "spring", stiffness: 500, damping: 30 }}
        />
      )}
    </motion.button>
  )
}
