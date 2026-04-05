"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { useApp } from "@/lib/app-context"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { ArrowRight, Sparkles, TrendingUp, Shield, Zap } from "lucide-react"

const steps = [
  {
    title: "Your Money,\nYour Future",
    subtitle: "WELCOME TO CLARITY",
    description: "The intelligent money companion that transforms how you see your financial future. Built for ambitious minds.",
    icon: Sparkles,
    gradient: "from-primary via-accent to-primary",
  },
  {
    title: "Visualize\nPossibilities",
    subtitle: "LIFE PATHS ENGINE",
    description: "Watch how today&apos;s small decisions compound into tomorrow&apos;s big outcomes. See your future before you live it.",
    icon: TrendingUp,
    gradient: "from-chart-2 via-primary to-chart-2",
  },
  {
    title: "Make Smarter\nChoices",
    subtitle: "BEHAVIORAL INTELLIGENCE",
    description: "Gentle nudges, not guilt trips. We help you pause, reflect, and decide with clarity — not anxiety.",
    icon: Zap,
    gradient: "from-warning via-accent to-warning",
  },
]

export function Onboarding() {
  const { setScreen, setUser, user } = useApp()
  const [step, setStep] = useState(0)
  const [name, setName] = useState("")
  const [income, setIncome] = useState("")

  const handleNext = () => {
    if (step < steps.length - 1) {
      setStep(step + 1)
    } else if (step === steps.length - 1) {
      setStep(step + 1)
    } else if (step === steps.length && name) {
      setStep(step + 1)
    } else if (step === steps.length + 1 && income) {
      setUser({
        ...user,
        name,
        monthlyIncome: parseInt(income) || 50000,
        onboardingComplete: true,
      })
      setScreen("home")
    }
  }

  const isInputStep = step >= steps.length

  return (
    <div className="min-h-screen bg-background flex flex-col relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-grid opacity-30" />
      <div className="absolute inset-0 bg-radial" />
      
      {/* Animated orbs */}
      <motion.div
        className="absolute top-20 -left-20 w-60 h-60 rounded-full bg-primary/10 blur-3xl"
        animate={{
          x: [0, 30, 0],
          y: [0, -20, 0],
        }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-40 -right-20 w-80 h-80 rounded-full bg-accent/10 blur-3xl"
        animate={{
          x: [0, -30, 0],
          y: [0, 20, 0],
        }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Progress indicator */}
      <div className="relative z-10 px-6 pt-8">
        <div className="flex gap-2">
          {[...Array(steps.length + 2)].map((_, i) => (
            <motion.div
              key={i}
              className="h-1 flex-1 rounded-full overflow-hidden bg-muted"
            >
              <motion.div
                className="h-full bg-gradient-to-r from-primary to-accent"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: i <= step ? 1 : 0 }}
                transition={{ duration: 0.5, ease: "easeOut" }}
                style={{ transformOrigin: "left" }}
              />
            </motion.div>
          ))}
        </div>
      </div>

      <AnimatePresence mode="wait">
        {!isInputStep ? (
          <motion.div
            key={`step-${step}`}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -40 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="flex-1 flex flex-col justify-center px-6 py-12 relative z-10"
          >
            <div className="mb-8">
              {/* Icon with glow */}
              <motion.div
                className="relative w-20 h-20 mb-8"
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ delay: 0.2, type: "spring", stiffness: 200, damping: 15 }}
              >
                <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${steps[step].gradient} opacity-20 blur-xl`} />
                <div className={`relative w-full h-full rounded-2xl bg-gradient-to-br ${steps[step].gradient} p-[1px]`}>
                  <div className="w-full h-full rounded-2xl bg-card flex items-center justify-center">
                    {(() => {
                      const Icon = steps[step].icon
                      return <Icon className="w-9 h-9 text-primary" />
                    })()}
                  </div>
                </div>
              </motion.div>
              
              <motion.p
                className="text-xs font-semibold tracking-[0.2em] text-primary mb-4"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
              >
                {steps[step].subtitle}
              </motion.p>
              
              <motion.h1
                className="text-4xl font-bold text-foreground mb-5 leading-tight whitespace-pre-line"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
              >
                {steps[step].title}
              </motion.h1>
              
              <motion.p
                className="text-lg text-muted-foreground leading-relaxed"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
              >
                {steps[step].description}
              </motion.p>
            </div>
          </motion.div>
        ) : step === steps.length ? (
          <motion.div
            key="name-step"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -40 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="flex-1 flex flex-col justify-center px-6 py-12 relative z-10"
          >
            <motion.div
              className="relative w-16 h-16 mb-6"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: "spring" }}
            >
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-primary to-accent opacity-20 blur-xl" />
              <div className="relative w-full h-full rounded-2xl bg-gradient-to-br from-primary to-accent p-[1px]">
                <div className="w-full h-full rounded-2xl bg-card flex items-center justify-center">
                  <Sparkles className="w-7 h-7 text-primary" />
                </div>
              </div>
            </motion.div>
            
            <motion.p
              className="text-xs font-semibold tracking-[0.2em] text-primary mb-3"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              PERSONALIZE
            </motion.p>
            
            <motion.h1
              className="text-3xl font-bold text-foreground mb-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              What should we call you?
            </motion.h1>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
            >
              <div className="relative">
                <Input
                  type="text"
                  placeholder="Your first name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="text-lg py-6 bg-card/50 border-border/50 backdrop-blur-sm focus:border-primary focus:ring-primary/20 transition-all"
                  autoFocus
                />
              </div>
              <p className="text-sm text-muted-foreground mt-4">
                We use this to make Clarity feel more personal
              </p>
            </motion.div>
          </motion.div>
        ) : (
          <motion.div
            key="income-step"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -40 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="flex-1 flex flex-col justify-center px-6 py-12 relative z-10"
          >
            <motion.div
              className="relative w-16 h-16 mb-6"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: "spring" }}
            >
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-success to-primary opacity-20 blur-xl" />
              <div className="relative w-full h-full rounded-2xl bg-gradient-to-br from-success to-primary p-[1px]">
                <div className="w-full h-full rounded-2xl bg-card flex items-center justify-center">
                  <Shield className="w-7 h-7 text-success" />
                </div>
              </div>
            </motion.div>
            
            <motion.p
              className="text-xs font-semibold tracking-[0.2em] text-primary mb-3"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              ALMOST THERE, {name.toUpperCase()}
            </motion.p>
            
            <motion.h1
              className="text-3xl font-bold text-foreground mb-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              Monthly income?
            </motion.h1>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
            >
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-lg font-medium text-muted-foreground">
                  ₹
                </span>
                <Input
                  type="number"
                  placeholder="50,000"
                  value={income}
                  onChange={(e) => setIncome(e.target.value)}
                  className="text-lg py-6 pl-9 bg-card/50 border-border/50 backdrop-blur-sm focus:border-primary focus:ring-primary/20 transition-all font-mono"
                  autoFocus
                />
              </div>
              <p className="text-sm text-muted-foreground mt-4 flex items-center gap-2">
                <Shield className="w-4 h-4" />
                This stays private and powers smarter insights
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Bottom button */}
      <div className="relative z-10 px-6 pb-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          <Button
            onClick={handleNext}
            disabled={
              (step === steps.length && !name) ||
              (step === steps.length + 1 && !income)
            }
            className="w-full py-6 text-base font-semibold rounded-xl bg-gradient-to-r from-primary to-accent hover:opacity-90 transition-opacity glow-sm disabled:opacity-40 disabled:glow-none"
          >
            {step === steps.length + 1 ? "Start My Journey" : "Continue"}
            <ArrowRight className="ml-2 w-5 h-5" />
          </Button>
        </motion.div>
        
        {step < steps.length && (
          <motion.button
            onClick={() => {
              setUser({ ...user, name: "Guest", monthlyIncome: 50000, onboardingComplete: true })
              setScreen("home")
            }}
            className="w-full mt-4 text-sm text-muted-foreground hover:text-foreground transition-colors"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
          >
            Skip for now
          </motion.button>
        )}
      </div>
    </div>
  )
}
