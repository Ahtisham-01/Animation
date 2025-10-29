"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Lightbulb, X, ChevronRight } from "lucide-react"

export default function TipsModal() {
  const [isOpen, setIsOpen] = useState(false)
  const [currentTip, setCurrentTip] = useState(0)

  const tips = [
    {
      title: "Use Spring Animations",
      description: "Spring animations feel more natural and responsive than linear transitions.",
    },
    {
      title: "Stagger Children",
      description: "Use staggerChildren to create cascading animations for lists and grids.",
    },
    {
      title: "Optimize Performance",
      description: "Use will-change CSS and GPU acceleration for smooth 60fps animations.",
    },
    {
      title: "Accessibility First",
      description: "Respect prefers-reduced-motion for users who prefer minimal animations.",
    },
  ]

  const nextTip = () => {
    setCurrentTip((prev) => (prev + 1) % tips.length)
  }

  return (
    <div className="space-y-4">
      <motion.button
        onClick={() => setIsOpen(true)}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="px-6 py-3 bg-amber-600 hover:bg-amber-700 text-white rounded-lg font-medium flex items-center gap-2 transition-colors"
      >
        <Lightbulb size={20} />
        <span>Animation Tips</span>
      </motion.button>

      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-black/50 z-40"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.9, rotateX: 10 }}
              animate={{ opacity: 1, scale: 1, rotateX: 0 }}
              exit={{ opacity: 0, scale: 0.9, rotateX: 10 }}
              className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-gradient-to-br from-slate-800 to-slate-900 rounded-xl p-8 w-96 shadow-2xl z-50 border border-slate-700"
            >
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-white flex items-center gap-2">
                  <Lightbulb size={24} className="text-amber-500" />
                  Tip {currentTip + 1}
                </h2>
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setIsOpen(false)}
                  className="text-slate-400 hover:text-white"
                >
                  <X size={24} />
                </motion.button>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={currentTip}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.3 }}
                >
                  <h3 className="text-xl font-bold text-white mb-3">{tips[currentTip].title}</h3>
                  <p className="text-slate-300 mb-6">{tips[currentTip].description}</p>
                </motion.div>
              </AnimatePresence>

              <div className="flex gap-3">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={nextTip}
                  className="flex-1 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium flex items-center justify-center gap-2 transition-colors"
                >
                  <span>Next Tip</span>
                  <ChevronRight size={18} />
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setIsOpen(false)}
                  className="flex-1 px-4 py-2 bg-slate-700 hover:bg-slate-600 text-white rounded-lg font-medium transition-colors"
                >
                  Close
                </motion.button>
              </div>

              {/* Progress Indicator */}
              <div className="flex gap-2 mt-4">
                {tips.map((_, i) => (
                  <motion.div
                    key={i}
                    className={`h-1 flex-1 rounded-full ${i === currentTip ? "bg-blue-600" : "bg-slate-700"}`}
                    layoutId="progress"
                  />
                ))}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  )
}
