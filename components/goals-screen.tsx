"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { useApp } from "@/lib/app-context"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Plane, Shield, Laptop, Plus, X, Sparkles, TrendingUp, Target, Zap } from "lucide-react"

const goalIcons: Record<string, typeof Plane> = {
  plane: Plane,
  shield: Shield,
  laptop: Laptop,
}

const goalGradients: Record<string, string> = {
  plane: "from-blue-500 to-cyan-500",
  shield: "from-emerald-500 to-teal-500",
  laptop: "from-purple-500 to-violet-500",
}

export function GoalsScreen() {
  const { goals, addGoal, updateGoal } = useApp()
  const [showAddGoal, setShowAddGoal] = useState(false)
  const [newGoal, setNewGoal] = useState({ name: "", target: "", deadline: "" })

  const totalSaved = goals.reduce((sum, g) => sum + g.current, 0)
  const totalTarget = goals.reduce((sum, g) => sum + g.target, 0)
  const overallProgress = totalTarget > 0 ? (totalSaved / totalTarget) * 100 : 0

  const handleAddGoal = () => {
    if (newGoal.name && newGoal.target) {
      addGoal({
        name: newGoal.name,
        target: parseInt(newGoal.target),
        current: 0,
        deadline: newGoal.deadline || new Date(Date.now() + 180 * 24 * 60 * 60 * 1000).toISOString().split("T")[0],
        icon: "plane",
      })
      setNewGoal({ name: "", target: "", deadline: "" })
      setShowAddGoal(false)
    }
  }

  const handleQuickSave = (goalId: string, amount: number) => {
    const goal = goals.find((g) => g.id === goalId)
    if (goal) {
      updateGoal(goalId, { current: Math.min(goal.current + amount, goal.target) })
    }
  }

  const getDaysRemaining = (deadline: string) => {
    const days = Math.ceil((new Date(deadline).getTime() - Date.now()) / (1000 * 60 * 60 * 24))
    if (days < 0) return "Overdue"
    if (days === 0) return "Today"
    if (days === 1) return "Tomorrow"
    if (days < 30) return `${days} days left`
    if (days < 365) return `${Math.floor(days / 30)} months left`
    return `${Math.floor(days / 365)} years left`
  }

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
          <p className="text-xs uppercase tracking-wider text-primary font-semibold mb-1">Goals</p>
          <h1 className="text-2xl font-bold text-foreground mb-1">Your Goals</h1>
          <p className="text-sm text-muted-foreground">Building your future, one step at a time</p>
        </motion.div>
      </div>

      {/* Overall Progress */}
      <motion.div
        className="px-6 mb-6"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        <div className="relative">
          <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-primary/30 to-accent/20 blur-xl" />
          <Card className="relative p-6 bg-card/80 backdrop-blur-sm border-primary/20 overflow-hidden rounded-3xl">
            <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full -translate-y-1/2 translate-x-1/2" />
            
            <div className="relative flex items-center gap-4 mb-5">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-primary to-accent p-[1px]">
                <div className="w-full h-full rounded-2xl bg-card flex items-center justify-center">
                  <TrendingUp className="w-7 h-7 text-primary" />
                </div>
              </div>
              <div>
                <p className="text-xs uppercase tracking-wider text-muted-foreground font-semibold">Total Progress</p>
                <p className="text-2xl font-bold text-foreground font-mono">
                  ₹{totalSaved.toLocaleString("en-IN")}
                  <span className="text-base font-normal text-muted-foreground">
                    {" "}/ ₹{totalTarget.toLocaleString("en-IN")}
                  </span>
                </p>
              </div>
            </div>
            <div className="w-full h-3 bg-muted/50 rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-gradient-to-r from-primary to-accent rounded-full"
                initial={{ width: 0 }}
                animate={{ width: `${overallProgress}%` }}
                transition={{ duration: 1, delay: 0.3, ease: "easeOut" }}
              />
            </div>
            <p className="text-sm text-muted-foreground mt-3 font-mono">
              {overallProgress.toFixed(0)}% of all goals achieved
            </p>
          </Card>
        </div>
      </motion.div>

      {/* Add Goal Button */}
      <motion.div
        className="px-6 mb-6"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
      >
        <motion.button
          onClick={() => setShowAddGoal(true)}
          whileHover={{ scale: 1.01 }}
          whileTap={{ scale: 0.99 }}
          className="w-full"
        >
          <Card className="p-5 border-dashed border-2 border-border/50 bg-card/50 hover:border-primary/50 hover:bg-card/80 transition-all">
            <div className="flex items-center justify-center gap-3 text-muted-foreground">
              <div className="w-10 h-10 rounded-xl bg-muted/50 flex items-center justify-center">
                <Plus className="w-5 h-5" />
              </div>
              <span className="font-medium">Add a new goal</span>
            </div>
          </Card>
        </motion.button>
      </motion.div>

      {/* Goals List */}
      <div className="px-6">
        <AnimatePresence mode="popLayout">
          {goals.map((goal, index) => {
            const progress = (goal.current / goal.target) * 100
            const Icon = goalIcons[goal.icon] || Target
            const gradient = goalGradients[goal.icon] || "from-primary to-accent"

            return (
              <motion.div
                key={goal.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ delay: 0.3 + index * 0.1 }}
                className="mb-4"
              >
                <Card className="p-5 bg-card/80 backdrop-blur-sm border-border/50 overflow-hidden">
                  <div className="flex items-start gap-4 mb-4">
                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${gradient} p-[1px]`}>
                      <div className="w-full h-full rounded-xl bg-card flex items-center justify-center">
                        <Icon className="w-6 h-6 text-foreground" />
                      </div>
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-foreground mb-1">{goal.name}</h3>
                      <p className="text-xs text-muted-foreground">{getDaysRemaining(goal.deadline)}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-foreground font-mono">₹{goal.current.toLocaleString("en-IN")}</p>
                      <p className="text-xs text-muted-foreground font-mono">of ₹{goal.target.toLocaleString("en-IN")}</p>
                    </div>
                  </div>

                  <div className="w-full h-2 bg-muted/50 rounded-full overflow-hidden mb-4">
                    <motion.div
                      className={`h-full rounded-full ${progress >= 100 ? "bg-success" : `bg-gradient-to-r ${gradient}`}`}
                      initial={{ width: 0 }}
                      animate={{ width: `${Math.min(progress, 100)}%` }}
                      transition={{ duration: 0.6, delay: 0.4 + index * 0.1 }}
                    />
                  </div>

                  {progress < 100 && (
                    <div className="flex gap-2">
                      {[500, 1000, 2000].map((amount) => (
                        <motion.button
                          key={amount}
                          onClick={() => handleQuickSave(goal.id, amount)}
                          whileTap={{ scale: 0.95 }}
                          className="flex-1 py-2.5 rounded-xl text-sm font-medium bg-muted/50 hover:bg-muted text-foreground transition-colors border border-border/50"
                        >
                          +₹{amount.toLocaleString("en-IN")}
                        </motion.button>
                      ))}
                    </div>
                  )}

                  {progress >= 100 && (
                    <motion.div 
                      className="flex items-center gap-2 text-success"
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                    >
                      <div className="w-6 h-6 rounded-full bg-success/20 flex items-center justify-center">
                        <Sparkles className="w-3.5 h-3.5" />
                      </div>
                      <span className="text-sm font-medium">Goal achieved! You did it!</span>
                    </motion.div>
                  )}
                </Card>
              </motion.div>
            )
          })}
        </AnimatePresence>
      </div>

      {/* Add Goal Modal */}
      <AnimatePresence>
        {showAddGoal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-background/80 backdrop-blur-md z-50 flex items-end"
            onClick={() => setShowAddGoal(false)}
          >
            <motion.div
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", damping: 25 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full bg-card rounded-t-3xl p-6 border-t border-border/50"
            >
              <div className="w-12 h-1 bg-muted rounded-full mx-auto mb-6" />
              
              <div className="flex items-center justify-between mb-6">
                <div>
                  <p className="text-xs uppercase tracking-wider text-primary font-semibold mb-1">New Goal</p>
                  <h2 className="text-xl font-bold text-foreground">Dream big</h2>
                </div>
                <button
                  onClick={() => setShowAddGoal(false)}
                  className="w-10 h-10 rounded-xl bg-muted/50 flex items-center justify-center hover:bg-muted transition-colors"
                >
                  <X className="w-5 h-5 text-muted-foreground" />
                </button>
              </div>

              <div className="space-y-5">
                <div>
                  <label className="text-xs uppercase tracking-wider text-muted-foreground font-semibold mb-2 block">
                    What are you saving for?
                  </label>
                  <Input
                    placeholder="e.g., Trip to Goa"
                    value={newGoal.name}
                    onChange={(e) => setNewGoal({ ...newGoal, name: e.target.value })}
                    className="bg-muted/50 border-border/50"
                  />
                </div>

                <div>
                  <label className="text-xs uppercase tracking-wider text-muted-foreground font-semibold mb-2 block">
                    How much do you need?
                  </label>
                  <div className="relative">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground font-mono">₹</span>
                    <Input
                      type="number"
                      placeholder="25,000"
                      className="pl-9 bg-muted/50 border-border/50 font-mono"
                      value={newGoal.target}
                      onChange={(e) => setNewGoal({ ...newGoal, target: e.target.value })}
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs uppercase tracking-wider text-muted-foreground font-semibold mb-2 block">
                    Target date
                  </label>
                  <Input
                    type="date"
                    value={newGoal.deadline}
                    onChange={(e) => setNewGoal({ ...newGoal, deadline: e.target.value })}
                    className="bg-muted/50 border-border/50"
                  />
                </div>

                <Button
                  onClick={handleAddGoal}
                  disabled={!newGoal.name || !newGoal.target}
                  className="w-full py-6 mt-4 bg-gradient-to-r from-primary to-accent hover:opacity-90 transition-opacity glow-sm disabled:opacity-40"
                >
                  <Zap className="w-5 h-5 mr-2" />
                  Create Goal
                </Button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
