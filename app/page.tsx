"use client"

import { useState } from "react"
import { motion } from "framer-motion" // Import motion from framer-motion
import ModalExamples from "@/components/modal-examples"
import DropdownComponent from "@/components/dropdown"
import CardAnimations from "@/components/card-animations"
import ChatSidebarVariations from "@/components/chat-sidebar-variations"

export default function Home() {
  const [activeTab, setActiveTab] = useState("modals")

  const tabs = [
    { id: "modals", label: "Modal Examples" },
    { id: "dropdown", label: "Dropdown" },
    { id: "cards", label: "Card Animations" },
    { id: "chat", label: "Chat Sidebar" },
  ]

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-white mb-2">Animation Components</h1>
        </div>

        {/* Tab Navigation */}
        <div className="flex flex-wrap gap-2 mb-8 pb-4 border-b border-slate-700 overflow-x-auto">
          {tabs.map((tab) => (
            <motion.button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-2 rounded-lg font-medium transition-all whitespace-nowrap ${
                activeTab === tab.id ? "bg-blue-600 text-white" : "bg-slate-800 text-slate-300 hover:bg-slate-700"
              }`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {tab.label}
            </motion.button>
          ))}
        </div>

        {/* Content */}
        <div className="bg-slate-800/50 rounded-xl border border-slate-700 p-8">
          {activeTab === "modals" && <ModalExamples />}
          {activeTab === "dropdown" && <DropdownComponent />}
          {activeTab === "cards" && <CardAnimations />}
          {activeTab === "chat" && <ChatSidebarVariations />}
        </div>
      </div>
    </main>
  )
}
