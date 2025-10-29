"use client"

import { motion } from "framer-motion"
import { Star, Heart, Share2 } from "lucide-react"

export default function CardAnimations() {
  const cardSets = [
    {
      title: "Scale on Hover",
      cards: [
        { id: 1, title: "Scale Up", icon: "📦", animation: { scale: 1.1 } },
        { id: 2, title: "Scale Large", icon: "🚀", animation: { scale: 1.2 } },
        { id: 3, title: "Scale Subtle", icon: "✨", animation: { scale: 1.05 } },
      ],
    },
    {
      title: "Lift on Hover",
      cards: [
        { id: 4, title: "Lift Small", icon: "🎯", animation: { y: -10, boxShadow: "0 10px 30px rgba(0,0,0,0.3)" } },
        { id: 5, title: "Lift Medium", icon: "🌀", animation: { y: -20, boxShadow: "0 20px 40px rgba(0,0,0,0.5)" } },
        { id: 6, title: "Lift Large", icon: "🎨", animation: { y: -30, boxShadow: "0 30px 60px rgba(0,0,0,0.7)" } },
      ],
    },
    {
      title: "Rotate on Hover",
      cards: [
        { id: 7, title: "Rotate 5°", icon: "🔄", animation: { rotate: 5 } },
        { id: 8, title: "Rotate 10°", icon: "🎪", animation: { rotate: 10 } },
        { id: 9, title: "Rotate 3D", icon: "🎭", animation: { rotateY: 15 } },
      ],
    },
    {
      title: "Glow on Hover",
      cards: [
        { id: 10, title: "Blue Glow", icon: "💎", animation: { boxShadow: "0 0 30px rgba(59, 130, 246, 0.8)" } },
        { id: 11, title: "Purple Glow", icon: "🌟", animation: { boxShadow: "0 0 30px rgba(168, 85, 247, 0.8)" } },
        { id: 12, title: "Green Glow", icon: "🌿", animation: { boxShadow: "0 0 30px rgba(34, 197, 94, 0.8)" } },
      ],
    },
    {
      title: "Skew on Hover",
      cards: [
        { id: 13, title: "Skew X", icon: "📐", animation: { skewX: 5 } },
        { id: 14, title: "Skew Y", icon: "📏", animation: { skewY: 5 } },
        { id: 15, title: "Skew Both", icon: "🔷", animation: { skewX: 5, skewY: 5 } },
      ],
    },
    {
      title: "Blur & Brightness",
      cards: [
        { id: 16, title: "Brighten", icon: "☀️", animation: { filter: "brightness(1.2)" } },
        { id: 17, title: "Saturate", icon: "🎨", animation: { filter: "saturate(1.5)" } },
        { id: 18, title: "Contrast", icon: "⚡", animation: { filter: "contrast(1.3)" } },
      ],
    },
  ]

  return (
    <div className="space-y-12">
      {cardSets.map((set, setIndex) => (
        <div key={setIndex}>
          <h3 className="text-lg font-bold text-white mb-4">{set.title}</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {set.cards.map((card) => (
              <motion.div
                key={card.id}
                whileHover={card.animation}
                whileTap={{ scale: 0.95 }}
                transition={{ duration: 0.3 }}
                className="bg-gradient-to-br from-slate-700 to-slate-800 rounded-lg p-6 cursor-pointer border border-slate-600 hover:border-blue-500 transition-colors"
              >
                <div className="text-4xl mb-3">{card.icon}</div>
                <h4 className="text-white font-bold">{card.title}</h4>
                <p className="text-slate-400 text-sm mt-2">Hover to see effect</p>
              </motion.div>
            ))}
          </div>
        </div>
      ))}

      {/* Interactive Premium Card */}
      <div>
        <h3 className="text-lg font-bold text-white mb-4">Interactive Premium Card</h3>
        <motion.div
          whileHover={{ scale: 1.05, y: -10 }}
          className="bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg p-8 cursor-pointer border border-blue-400 max-w-md"
        >
          <div className="flex items-start justify-between mb-4">
            <div>
              <h4 className="text-2xl font-bold text-white">Premium Card</h4>
              <p className="text-blue-100 text-sm mt-1">Interactive animation demo</p>
            </div>
            <motion.div whileHover={{ rotate: 360 }} transition={{ duration: 0.6 }}>
              <Star size={24} className="text-yellow-300 fill-yellow-300" />
            </motion.div>
          </div>

          <p className="text-blue-100 mb-6">
            This card combines multiple animations for a rich interactive experience.
          </p>

          <div className="flex gap-3">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="flex-1 px-4 py-2 bg-white text-blue-600 rounded-lg font-medium transition-colors"
            >
              Action
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="px-4 py-2 bg-blue-500 hover:bg-blue-400 text-white rounded-lg transition-colors"
            >
              <Heart size={20} />
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="px-4 py-2 bg-blue-500 hover:bg-blue-400 text-white rounded-lg transition-colors"
            >
              <Share2 size={20} />
            </motion.button>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
