"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { useApp } from "@/lib/app-context"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Plane, Shield, Laptop, Plus, X, Sparkles, TrendingUp } from "lucide-react"

const goalIcons: Record<string, typeof Plane> = {
  plane: Plane,
  shield: Shield,
  laptop: Laptop,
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
    <div className="min-h-screen bg-background pb-24">
      {/* Header */}
      <div className="px-6 pt-8 pb-4">
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="text-2xl font-bold text-foreground mb-1">Your Goals</h1>
          <p className="text-muted-foreground">Building your future, one step at a time</p>
        </motion.div>
      </div>

      {/* Overall Progress */}
      <motion.div
        className="px-6 mb-6"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        <Card className="p-6 bg-gradient-to-br from-primary/10 to-primary/5 border-primary/20">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-primary" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Total Progress</p>
              <p className="text-2xl font-bold text-foreground">
                ₹{totalSaved.toLocaleString("en-IN")}
                <span className="text-base font-normal text-muted-foreground">
                  {" "}/ ₹{totalTarget.toLocaleString("en-IN")}
                </span>
              </p>
            </div>
          </div>
          <div className="w-full h-3 bg-muted rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-primary rounded-full"
              initial={{ width: 0 }}
              animate={{ width: `${overallProgress}%` }}
              transition={{ duration: 0.8, delay: 0.3 }}
            />
          </div>
          <p className="text-sm text-muted-foreground mt-2">
            {overallProgress.toFixed(0)}% of all goals achieved
          </p>
        </Card>
      </motion.div>

      {/* Add Goal Button */}
      <motion.div
        className="px-6 mb-6"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
      >
        <Button
          onClick={() => setShowAddGoal(true)}
          variant="outline"
          className="w-full py-6 border-dashed"
        >
          <Plus className="w-5 h-5 mr-2" />
          Add a new goal
        </Button>
      </motion.div>

      {/* Goals List */}
      <div className="px-6">
        <AnimatePresence mode="popLayout">
          {goals.map((goal, index) => {
            const progress = (goal.current / goal.target) * 100
            const Icon = goalIcons[goal.icon] || Sparkles

            return (
              <motion.div
                key={goal.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ delay: 0.3 + index * 0.1 }}
                className="mb-4"
              >
                <Card className="p-5">
                  <div className="flex items-start gap-4 mb-4">
                    <div className="w-12 h-12 rounded-xl bg-accent/30 flex items-center justify-center">
                      <Icon className="w-6 h-6 text-accent-foreground" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-foreground mb-1">{goal.name}</h3>
                      <p className="text-sm text-muted-foreground">{getDaysRemaining(goal.deadline)}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-foreground">₹{goal.current.toLocaleString("en-IN")}</p>
                      <p className="text-sm text-muted-foreground">of ₹{goal.target.toLocaleString("en-IN")}</p>
                    </div>
                  </div>

                  <div className="w-full h-2 bg-muted rounded-full overflow-hidden mb-4">
                    <motion.div
                      className={`h-full rounded-full ${progress >= 100 ? "bg-success" : "bg-primary"}`}
                      initial={{ width: 0 }}
                      animate={{ width: `${Math.min(progress, 100)}%` }}
                      transition={{ duration: 0.6, delay: 0.4 + index * 0.1 }}
                    />
                  </div>

                  {progress < 100 && (
                    <div className="flex gap-2">
                      <Button
                        variant="secondary"
                        size="sm"
                        className="flex-1"
                        onClick={() => handleQuickSave(goal.id, 500)}
                      >
                        +₹500
                      </Button>
                      <Button
                        variant="secondary"
                        size="sm"
                        className="flex-1"
                        onClick={() => handleQuickSave(goal.id, 1000)}
                      >
                        +₹1,000
                      </Button>
                      <Button
                        variant="secondary"
                        size="sm"
                        className="flex-1"
                        onClick={() => handleQuickSave(goal.id, 2000)}
                      >
                        +₹2,000
                      </Button>
                    </div>
                  )}

                  {progress >= 100 && (
                    <div className="flex items-center gap-2 text-success">
                      <Sparkles className="w-4 h-4" />
                      <span className="text-sm font-medium">Goal achieved! You did it!</span>
                    </div>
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
            className="fixed inset-0 bg-foreground/50 backdrop-blur-sm z-50 flex items-end"
            onClick={() => setShowAddGoal(false)}
          >
            <motion.div
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", damping: 25 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full bg-card rounded-t-3xl p-6"
            >
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-foreground">New Goal</h2>
                <button
                  onClick={() => setShowAddGoal(false)}
                  className="w-8 h-8 rounded-full bg-muted flex items-center justify-center"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="text-sm font-medium text-foreground mb-2 block">
                    What are you saving for?
                  </label>
                  <Input
                    placeholder="e.g., Trip to Goa"
                    value={newGoal.name}
                    onChange={(e) => setNewGoal({ ...newGoal, name: e.target.value })}
                  />
                </div>

                <div>
                  <label className="text-sm font-medium text-foreground mb-2 block">
                    How much do you need?
                  </label>
                  <div className="relative">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground">₹</span>
                    <Input
                      type="number"
                      placeholder="25,000"
                      className="pl-8"
                      value={newGoal.target}
                      onChange={(e) => setNewGoal({ ...newGoal, target: e.target.value })}
                    />
                  </div>
                </div>

                <div>
                  <label className="text-sm font-medium text-foreground mb-2 block">
                    When do you want to reach it?
                  </label>
                  <Input
                    type="date"
                    value={newGoal.deadline}
                    onChange={(e) => setNewGoal({ ...newGoal, deadline: e.target.value })}
                  />
                </div>

                <Button
                  onClick={handleAddGoal}
                  disabled={!newGoal.name || !newGoal.target}
                  className="w-full py-6 mt-4"
                >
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
