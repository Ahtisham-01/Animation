"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"

const modalVariants = [
  // Original 10 examples
  {
    name: "Scale & Fade",
    initial: { scale: 0, opacity: 0 },
    animate: { scale: 1, opacity: 1 },
    exit: { scale: 0, opacity: 0 },
  },
  {
    name: "Slide from Top",
    initial: { y: -100, opacity: 0 },
    animate: { y: 0, opacity: 1 },
    exit: { y: -100, opacity: 0 },
  },
  {
    name: "Slide from Bottom",
    initial: { y: 100, opacity: 0 },
    animate: { y: 0, opacity: 1 },
    exit: { y: 100, opacity: 0 },
  },
  {
    name: "Slide from Left",
    initial: { x: -100, opacity: 0 },
    animate: { x: 0, opacity: 1 },
    exit: { x: -100, opacity: 0 },
  },
  {
    name: "Slide from Right",
    initial: { x: 100, opacity: 0 },
    animate: { x: 0, opacity: 1 },
    exit: { x: 100, opacity: 0 },
  },
  {
    name: "Rotate & Scale",
    initial: { rotate: -10, scale: 0.8, opacity: 0 },
    animate: { rotate: 0, scale: 1, opacity: 1 },
    exit: { rotate: -10, scale: 0.8, opacity: 0 },
  },
  {
    name: "Blur & Zoom",
    initial: { scale: 1.2, opacity: 0 },
    animate: { scale: 1, opacity: 1 },
    exit: { scale: 1.2, opacity: 0 },
  },
  {
    name: "Elastic Pop",
    initial: { scale: 0, opacity: 0 },
    animate: { scale: 1, opacity: 1 },
    exit: { scale: 0, opacity: 0 },
    transition: { type: "spring", stiffness: 200, damping: 10 },
  },
  {
    name: "Flip In",
    initial: { rotateY: 90, opacity: 0 },
    animate: { rotateY: 0, opacity: 1 },
    exit: { rotateY: 90, opacity: 0 },
  },
  {
    name: "Bounce In",
    initial: { scale: 0, opacity: 0 },
    animate: { scale: 1, opacity: 1 },
    exit: { scale: 0, opacity: 0 },
    transition: { type: "spring", stiffness: 100, damping: 5 },
  },
  {
    name: "Skew & Fade",
    initial: { skewY: 10, opacity: 0 },
    animate: { skewY: 0, opacity: 1 },
    exit: { skewY: 10, opacity: 0 },
  },
  {
    name: "Rotate 3D",
    initial: { rotateX: 90, opacity: 0 },
    animate: { rotateX: 0, opacity: 1 },
    exit: { rotateX: 90, opacity: 0 },
  },
  {
    name: "Spiral In",
    initial: { rotate: -180, scale: 0, opacity: 0 },
    animate: { rotate: 0, scale: 1, opacity: 1 },
    exit: { rotate: -180, scale: 0, opacity: 0 },
    transition: { type: "spring", stiffness: 80, damping: 15 },
  },
  {
    name: "Slide & Rotate",
    initial: { x: -100, rotate: -45, opacity: 0 },
    animate: { x: 0, rotate: 0, opacity: 1 },
    exit: { x: -100, rotate: -45, opacity: 0 },
  },
  {
    name: "Smooth Fade",
    initial: { opacity: 0 },
    animate: { opacity: 1 },
    exit: { opacity: 0 },
    transition: { duration: 0.5 },
  },
  {
    name: "Zoom In",
    initial: { scale: 0.5, opacity: 0 },
    animate: { scale: 1, opacity: 1 },
    exit: { scale: 0.5, opacity: 0 },
    transition: { type: "spring", stiffness: 150, damping: 12 },
  },
  {
    name: "Flip Y",
    initial: { rotateY: -90, opacity: 0 },
    animate: { rotateY: 0, opacity: 1 },
    exit: { rotateY: -90, opacity: 0 },
    transition: { duration: 0.4 },
  },
  {
    name: "Flip X",
    initial: { rotateX: -90, opacity: 0 },
    animate: { rotateX: 0, opacity: 1 },
    exit: { rotateX: -90, opacity: 0 },
    transition: { duration: 0.4 },
  },
  {
    name: "Swing In",
    initial: { rotate: -45, opacity: 0 },
    animate: { rotate: 0, opacity: 1 },
    exit: { rotate: -45, opacity: 0 },
    transition: { type: "spring", stiffness: 100, damping: 8 },
  },
  {
    name: "Slide Diagonal",
    initial: { x: -100, y: -100, opacity: 0 },
    animate: { x: 0, y: 0, opacity: 1 },
    exit: { x: -100, y: -100, opacity: 0 },
  },
  {
    name: "Expand",
    initial: { scale: 0.1, opacity: 0 },
    animate: { scale: 1, opacity: 1 },
    exit: { scale: 0.1, opacity: 0 },
    transition: { type: "spring", stiffness: 120, damping: 14 },
  },
  {
    name: "Rotate 360",
    initial: { rotate: -360, scale: 0, opacity: 0 },
    animate: { rotate: 0, scale: 1, opacity: 1 },
    exit: { rotate: -360, scale: 0, opacity: 0 },
    transition: { duration: 0.6 },
  },
  {
    name: "Skew X",
    initial: { skewX: 20, opacity: 0 },
    animate: { skewX: 0, opacity: 1 },
    exit: { skewX: 20, opacity: 0 },
  },
  {
    name: "Bounce Scale",
    initial: { scale: 0, opacity: 0 },
    animate: { scale: 1, opacity: 1 },
    exit: { scale: 0, opacity: 0 },
    transition: { type: "spring", stiffness: 60, damping: 3 },
  },
  {
    name: "Slide Top-Left",
    initial: { x: -150, y: -150, opacity: 0 },
    animate: { x: 0, y: 0, opacity: 1 },
    exit: { x: -150, y: -150, opacity: 0 },
    transition: { type: "spring", stiffness: 100, damping: 10 },
  },
  {
    name: "Perspective",
    initial: { perspective: 1000, rotateX: 90, opacity: 0 },
    animate: { rotateX: 0, opacity: 1 },
    exit: { rotateX: 90, opacity: 0 },
    transition: { duration: 0.5 },
  },
]

export default function ModalExamples() {
  const [openModals, setOpenModals] = useState<Record<number, boolean>>({})

  const toggleModal = (index: number) => {
    setOpenModals((prev) => ({ ...prev, [index]: !prev[index] }))
  }

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
        {modalVariants.map((variant, index) => (
          <div key={index} className="flex flex-col gap-2">
            <button
              onClick={() => toggleModal(index)}
              className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors text-sm"
            >
              {variant.name}
            </button>

            <AnimatePresence>
              {openModals[index] && (
                <>
                  {/* Backdrop */}
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onClick={() => toggleModal(index)}
                    className="fixed inset-0 bg-black/50 z-40"
                  />

                  {/* Modal */}
                  <motion.div
                    initial={variant.initial}
                    animate={variant.animate}
                    exit={variant.exit}
                    transition={variant.transition || { duration: 0.3 }}
                    className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-slate-800 rounded-xl p-6 w-96 shadow-2xl z-50 border border-slate-700"
                  >
                    <h2 className="text-xl font-bold text-white mb-4">{variant.name}</h2>
                    <p className="text-slate-300 mb-6">This is a {variant.name} modal animation example.</p>
                    <button
                      onClick={() => toggleModal(index)}
                      className="w-full px-4 py-2 bg-slate-700 hover:bg-slate-600 text-white rounded-lg font-medium transition-colors"
                    >
                      Close
                    </button>
                  </motion.div>
                </>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>
    </div>
  )
}
