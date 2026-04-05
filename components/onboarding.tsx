"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { useApp } from "@/lib/app-context"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { ArrowRight, Sparkles, Heart, TrendingUp, Shield } from "lucide-react"

const steps = [
  {
    title: "Welcome to Clarity",
    subtitle: "Money doesn't have to be stressful",
    description: "We're here to help you understand your finances in a way that actually makes sense. No jargon, no judgment, just clarity.",
    icon: Sparkles,
  },
  {
    title: "See Your Future",
    subtitle: "Not just numbers, possibilities",
    description: "Watch how small choices today ripple into your tomorrow. We'll show you the life you could be building.",
    icon: TrendingUp,
  },
  {
    title: "Built for You",
    subtitle: "Money is personal. Your app should be too.",
    description: "Whether you're saving for a trip, building an emergency fund, or just trying to stress less about money — we've got you.",
    icon: Heart,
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
      setStep(step + 1) // Move to name input
    } else if (step === steps.length && name) {
      setStep(step + 1) // Move to income input
    } else if (step === steps.length + 1 && income) {
      // Complete onboarding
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
    <div className="min-h-screen bg-background flex flex-col">
      {/* Progress indicator */}
      <div className="px-6 pt-6">
        <div className="flex gap-2">
          {[...Array(steps.length + 2)].map((_, i) => (
            <motion.div
              key={i}
              className={`h-1 flex-1 rounded-full ${
                i <= step ? "bg-primary" : "bg-muted"
              }`}
              initial={{ scaleX: 0 }}
              animate={{ scaleX: i <= step ? 1 : 0.3 }}
              transition={{ duration: 0.3 }}
            />
          ))}
        </div>
      </div>

      <AnimatePresence mode="wait">
        {!isInputStep ? (
          <motion.div
            key={`step-${step}`}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.4 }}
            className="flex-1 flex flex-col justify-center px-6 py-12"
          >
            <div className="mb-8">
              <motion.div
                className="w-20 h-20 rounded-2xl bg-primary/10 flex items-center justify-center mb-6"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2, type: "spring" }}
              >
                {(() => {
                  const Icon = steps[step].icon
                  return <Icon className="w-10 h-10 text-primary" />
                })()}
              </motion.div>
              
              <motion.p
                className="text-sm font-medium text-primary mb-2"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
              >
                {steps[step].subtitle}
              </motion.p>
              
              <motion.h1
                className="text-3xl font-bold text-foreground mb-4 text-balance"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
              >
                {steps[step].title}
              </motion.h1>
              
              <motion.p
                className="text-lg text-muted-foreground leading-relaxed text-pretty"
                initial={{ opacity: 0, y: 10 }}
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
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.4 }}
            className="flex-1 flex flex-col justify-center px-6 py-12"
          >
            <motion.div
              className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mb-6"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: "spring" }}
            >
              <Heart className="w-8 h-8 text-primary" />
            </motion.div>
            
            <motion.p
              className="text-sm font-medium text-primary mb-2"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              Let&apos;s get personal
            </motion.p>
            
            <motion.h1
              className="text-3xl font-bold text-foreground mb-4"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              What should we call you?
            </motion.h1>
            
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
            >
              <Input
                type="text"
                placeholder="Your first name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="text-lg py-6 bg-card border-border"
                autoFocus
              />
              <p className="text-sm text-muted-foreground mt-3">
                We use this to personalize your experience
              </p>
            </motion.div>
          </motion.div>
        ) : (
          <motion.div
            key="income-step"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.4 }}
            className="flex-1 flex flex-col justify-center px-6 py-12"
          >
            <motion.div
              className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mb-6"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: "spring" }}
            >
              <Shield className="w-8 h-8 text-primary" />
            </motion.div>
            
            <motion.p
              className="text-sm font-medium text-primary mb-2"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              Almost there, {name}!
            </motion.p>
            
            <motion.h1
              className="text-3xl font-bold text-foreground mb-4"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              What&apos;s your monthly income?
            </motion.h1>
            
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
            >
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-lg text-muted-foreground">
                  ₹
                </span>
                <Input
                  type="number"
                  placeholder="50,000"
                  value={income}
                  onChange={(e) => setIncome(e.target.value)}
                  className="text-lg py-6 pl-8 bg-card border-border"
                  autoFocus
                />
              </div>
              <p className="text-sm text-muted-foreground mt-3">
                This stays private and helps us give you better insights
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Bottom button */}
      <div className="px-6 pb-8">
        <Button
          onClick={handleNext}
          disabled={
            (step === steps.length && !name) ||
            (step === steps.length + 1 && !income)
          }
          className="w-full py-6 text-lg font-medium rounded-xl"
        >
          {step === steps.length + 1 ? "Start My Journey" : "Continue"}
          <ArrowRight className="ml-2 w-5 h-5" />
        </Button>
        
        {step < steps.length && (
          <button
            onClick={() => {
              setUser({ ...user, name: "Friend", monthlyIncome: 50000, onboardingComplete: true })
              setScreen("home")
            }}
            className="w-full mt-4 text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            Skip for now
          </button>
        )}
      </div>
    </div>
  )
}
