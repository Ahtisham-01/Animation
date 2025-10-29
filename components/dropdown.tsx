"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { ChevronDown } from "lucide-react"

export default function DropdownComponent() {
  const [activeVariation, setActiveVariation] = useState("slide")

  const variations = [
    { id: "slide", label: "Slide & Scale" },
    { id: "fade", label: "Fade & Rotate" },
    { id: "bounce", label: "Bounce In" },
    { id: "elastic", label: "Elastic" },
    { id: "blur", label: "Blur & Zoom" },
  ]

  return (
    <div className="space-y-8">
      {/* Variation Selector */}
      <div className="flex flex-wrap gap-2">
        {variations.map((variation) => (
          <motion.button
            key={variation.id}
            onClick={() => setActiveVariation(variation.id)}
            className={`px-4 py-2 rounded-lg font-medium transition-all ${
              activeVariation === variation.id
                ? "bg-blue-600 text-white"
                : "bg-slate-700 text-slate-300 hover:bg-slate-600"
            }`}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            {variation.label}
          </motion.button>
        ))}
      </div>

      {/* Dropdown Variations */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Slide & Scale Variation */}
        {activeVariation === "slide" && (
          <DropdownVariation
            title="Slide & Scale"
            animation={{
              hidden: { opacity: 0, y: -10, scale: 0.95 },
              visible: { opacity: 1, y: 0, scale: 1 },
              exit: { opacity: 0, y: -10, scale: 0.95 },
            }}
          />
        )}

        {/* Fade & Rotate Variation */}
        {activeVariation === "fade" && (
          <DropdownVariation
            title="Fade & Rotate"
            animation={{
              hidden: { opacity: 0, rotate: -10 },
              visible: { opacity: 1, rotate: 0 },
              exit: { opacity: 0, rotate: -10 },
            }}
          />
        )}

        {/* Bounce In Variation */}
        {activeVariation === "bounce" && (
          <DropdownVariation
            title="Bounce In"
            animation={{
              hidden: { opacity: 0, y: -20 },
              visible: {
                opacity: 1,
                y: 0,
                transition: { type: "spring", stiffness: 300, damping: 20 },
              },
              exit: { opacity: 0, y: -20 },
            }}
          />
        )}

        {/* Elastic Variation */}
        {activeVariation === "elastic" && (
          <DropdownVariation
            title="Elastic"
            animation={{
              hidden: { opacity: 0, x: -20 },
              visible: {
                opacity: 1,
                x: 0,
                transition: { type: "spring", stiffness: 200, damping: 15 },
              },
              exit: { opacity: 0, x: -20 },
            }}
          />
        )}

        {/* Blur & Zoom Variation */}
        {activeVariation === "blur" && (
          <DropdownVariation
            title="Blur & Zoom"
            animation={{
              hidden: { opacity: 0, scale: 0.8, filter: "blur(10px)" },
              visible: { opacity: 1, scale: 1, filter: "blur(0px)" },
              exit: { opacity: 0, scale: 0.8, filter: "blur(10px)" },
            }}
          />
        )}
      </div>

      {/* Multiple Dropdowns Grid */}
      <div className="mt-12">
        <h3 className="text-lg font-semibold text-white mb-4">Multiple Dropdowns</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {["Dropdown 1", "Dropdown 2", "Dropdown 3"].map((label, idx) => (
            <DropdownItem key={idx} label={label} />
          ))}
        </div>
      </div>
    </div>
  )
}

function DropdownVariation({
  title,
  animation,
}: {
  title: string
  animation: any
}) {
  const [isOpen, setIsOpen] = useState(false)
  const [selected, setSelected] = useState("Option 1")

  const options = ["Option 1", "Option 2", "Option 3", "Option 4", "Option 5"]

  const itemVariants = {
    hidden: { opacity: 0, x: -10 },
    visible: (i: number) => ({
      opacity: 1,
      x: 0,
      transition: { delay: i * 0.05 },
    }),
  }

  return (
    <div>
      <label className="block text-sm font-medium text-slate-300 mb-2">{title}</label>
      <div className="relative">
        <motion.button
          onClick={() => setIsOpen(!isOpen)}
          className="w-full px-4 py-3 bg-slate-700 text-white rounded-lg font-medium flex items-center justify-between transition-colors"
          whileHover={{ scale: 1.02, backgroundColor: "#475569" }}
          whileTap={{ scale: 0.98 }}
        >
          <span>{selected}</span>
          <motion.div animate={{ rotate: isOpen ? 180 : 0 }} transition={{ duration: 0.2 }}>
            <ChevronDown size={20} />
          </motion.div>
        </motion.button>

        <AnimatePresence>
          {isOpen && (
            <motion.div
              variants={animation}
              initial="hidden"
              animate="visible"
              exit="exit"
              transition={{ duration: 0.2 }}
              className="absolute top-full left-0 right-0 mt-2 bg-slate-700 rounded-lg shadow-lg z-50 overflow-hidden border border-slate-600"
            >
              {options.map((option, i) => (
                <motion.button
                  key={option}
                  custom={i}
                  variants={itemVariants}
                  initial="hidden"
                  animate="visible"
                  onClick={() => {
                    setSelected(option)
                    setIsOpen(false)
                  }}
                  className={`w-full px-4 py-3 text-left font-medium transition-colors ${
                    selected === option ? "bg-blue-600 text-white" : "text-slate-300 hover:bg-slate-600"
                  }`}
                  whileHover={{ paddingLeft: 24 }}
                >
                  {option}
                </motion.button>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}

function DropdownItem({ label }: { label: string }) {
  const [isOpen, setIsOpen] = useState(false)
  const [selected, setSelected] = useState("Select")

  return (
    <div className="relative">
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full px-4 py-2 bg-slate-700 text-white rounded-lg font-medium flex items-center justify-between transition-colors"
        whileHover={{ scale: 1.05, backgroundColor: "#475569" }}
        whileTap={{ scale: 0.95 }}
      >
        <span className="text-sm">{selected}</span>
        <motion.div animate={{ rotate: isOpen ? 180 : 0 }}>
          <ChevronDown size={16} />
        </motion.div>
      </motion.button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.95 }}
            className="absolute top-full left-0 right-0 mt-2 bg-slate-700 rounded-lg shadow-lg z-50 overflow-hidden"
          >
            {["Item 1", "Item 2", "Item 3"].map((item, i) => (
              <motion.button
                key={item}
                onClick={() => {
                  setSelected(item)
                  setIsOpen(false)
                }}
                className="w-full px-4 py-2 text-left text-sm text-slate-300 hover:bg-slate-600 transition-colors"
                whileHover={{ paddingLeft: 20, backgroundColor: "#475569" }}
                custom={i}
                variants={{
                  hidden: { opacity: 0 },
                  visible: { opacity: 1, transition: { delay: i * 0.05 } },
                }}
                initial="hidden"
                animate="visible"
              >
                {item}
              </motion.button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
