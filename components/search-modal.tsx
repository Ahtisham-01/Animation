"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Search, X } from "lucide-react"

export default function SearchModal() {
  const [isOpen, setIsOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")

  const results = [
    { id: 1, title: "Animation Guide", category: "Documentation" },
    { id: 2, title: "Framer Motion Basics", category: "Tutorial" },
    { id: 3, title: "Advanced Animations", category: "Course" },
    { id: 4, title: "Performance Tips", category: "Blog" },
  ]

  const filteredResults = results.filter(
    (r) =>
      r.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      r.category.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  return (
    <div className="space-y-4">
      <motion.button
        onClick={() => setIsOpen(true)}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="w-full px-4 py-3 bg-slate-700 hover:bg-slate-600 text-slate-300 rounded-lg font-medium flex items-center gap-2 transition-colors"
      >
        <Search size={20} />
        <span>Open Search Modal</span>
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
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="fixed top-20 left-1/2 -translate-x-1/2 w-full max-w-2xl bg-slate-800 rounded-xl shadow-2xl z-50 border border-slate-700 overflow-hidden"
            >
              {/* Search Input */}
              <div className="p-4 border-b border-slate-700">
                <div className="flex items-center gap-3 bg-slate-700 rounded-lg px-4 py-2">
                  <Search size={20} className="text-slate-400" />
                  <input
                    autoFocus
                    type="text"
                    placeholder="Search..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="flex-1 bg-transparent text-white placeholder-slate-400 outline-none"
                  />
                  <motion.button whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }} onClick={() => setIsOpen(false)}>
                    <X size={20} className="text-slate-400" />
                  </motion.button>
                </div>
              </div>

              {/* Results */}
              <div className="max-h-96 overflow-y-auto">
                {filteredResults.length > 0 ? (
                  <motion.div className="divide-y divide-slate-700">
                    {filteredResults.map((result, i) => (
                      <motion.div
                        key={result.id}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.05 }}
                        className="p-4 hover:bg-slate-700 cursor-pointer transition-colors"
                      >
                        <h3 className="text-white font-medium">{result.title}</h3>
                        <p className="text-sm text-slate-400">{result.category}</p>
                      </motion.div>
                    ))}
                  </motion.div>
                ) : (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="p-8 text-center text-slate-400"
                  >
                    No results found
                  </motion.div>
                )}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  )
}
