"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { ChevronDown, MessageSquare, Plus, Trash2 } from "lucide-react"

export default function ChatSidebarVariations() {
  const [activeVariation, setActiveVariation] = useState(0)
  const [isOpen, setIsOpen] = useState(true)
  const [expandedChat, setExpandedChat] = useState<number | null>(null)
  const [chats, setChats] = useState([
    { id: 1, title: "Animation Basics", messages: 12 },
    { id: 2, title: "Framer Motion Tips", messages: 8 },
    { id: 3, title: "Performance Guide", messages: 15 },
  ])

  const variations = [
    {
      name: "Slide Width",
      sidebarVariants: {
        open: { width: 280, transition: { duration: 0.3 } },
        closed: { width: 80, transition: { duration: 0.3 } },
      },
      contentVariants: {
        open: { opacity: 1, x: 0 },
        closed: { opacity: 0, x: -20 },
      },
    },
    {
      name: "Rotate & Slide",
      sidebarVariants: {
        open: { x: 0, rotateY: 0, transition: { duration: 0.3 } },
        closed: { x: -100, rotateY: 45, transition: { duration: 0.3 } },
      },
      contentVariants: {
        open: { opacity: 1, x: 0 },
        closed: { opacity: 0, x: -20 },
      },
    },
    {
      name: "Elastic Bounce",
      sidebarVariants: {
        open: { width: 280, transition: { type: "spring", stiffness: 100, damping: 15 } },
        closed: { width: 80, transition: { type: "spring", stiffness: 100, damping: 15 } },
      },
      contentVariants: {
        open: { opacity: 1, x: 0, transition: { type: "spring", stiffness: 100 } },
        closed: { opacity: 0, x: -20, transition: { type: "spring", stiffness: 100 } },
      },
    },
    {
      name: "Expand & Glow",
      sidebarVariants: {
        open: { width: 280, boxShadow: "0 0 20px rgba(59, 130, 246, 0.5)", transition: { duration: 0.3 } },
        closed: { width: 80, boxShadow: "0 0 0px rgba(59, 130, 246, 0)", transition: { duration: 0.3 } },
      },
      contentVariants: {
        open: { opacity: 1, x: 0 },
        closed: { opacity: 0, x: -20 },
      },
    },
    {
      name: "Smooth Fade",
      sidebarVariants: {
        open: { width: 280, opacity: 1, transition: { duration: 0.5 } },
        closed: { width: 80, opacity: 0.6, transition: { duration: 0.5 } },
      },
      contentVariants: {
        open: { opacity: 1, x: 0 },
        closed: { opacity: 0, x: -30 },
      },
    },
    {
      name: "Spring Pop",
      sidebarVariants: {
        open: { width: 280, transition: { type: "spring", stiffness: 200, damping: 20 } },
        closed: { width: 80, transition: { type: "spring", stiffness: 200, damping: 20 } },
      },
      contentVariants: {
        open: { opacity: 1, scale: 1, transition: { type: "spring", stiffness: 150 } },
        closed: { opacity: 0, scale: 0.7, transition: { type: "spring", stiffness: 150 } },
      },
    },
    {
      name: "Rotate 3D",
      sidebarVariants: {
        open: { width: 280, rotateY: 0, transition: { duration: 0.5 } },
        closed: { width: 80, rotateY: -45, transition: { duration: 0.5 } },
      },
      contentVariants: {
        open: { opacity: 1, x: 0, rotateY: 0 },
        closed: { opacity: 0, x: -20, rotateY: -30 },
      },
    },
    {
      name: "Bounce Slide",
      sidebarVariants: {
        open: { width: 280, transition: { type: "spring", stiffness: 80, damping: 10 } },
        closed: { width: 80, transition: { type: "spring", stiffness: 80, damping: 10 } },
      },
      contentVariants: {
        open: { opacity: 1, x: 0, transition: { type: "spring", stiffness: 80, delay: 0.1 } },
        closed: { opacity: 0, x: -20, transition: { type: "spring", stiffness: 80 } },
      },
    },
  ]

  const currentVariation = variations[activeVariation]

  return (
    <div className="space-y-6">
      {/* Variation Selector */}
      <div className="flex gap-2 flex-wrap">
        {variations.map((v, i) => (
          <motion.button
            key={i}
            onClick={() => setActiveVariation(i)}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className={`px-4 py-2 rounded-lg font-medium transition-all ${
              activeVariation === i
                ? "bg-blue-600 text-white shadow-lg shadow-blue-500/50"
                : "bg-slate-700 text-slate-300 hover:bg-slate-600"
            }`}
          >
            {v.name}
          </motion.button>
        ))}
      </div>

      {/* Chat Sidebar */}
      <div className="flex gap-4 h-96 bg-slate-900 rounded-lg overflow-hidden border border-slate-700">
        {/* Sidebar */}
        <motion.div
          variants={currentVariation.sidebarVariants}
          animate={isOpen ? "open" : "closed"}
          className="bg-slate-800 border-r border-slate-700 flex flex-col"
        >
          {/* Header */}
          <div className="p-4 border-b border-slate-700 flex items-center justify-between">
            <motion.div
              variants={currentVariation.contentVariants}
              animate={isOpen ? "open" : "closed"}
              className="flex items-center gap-2"
            >
              <MessageSquare size={20} className="text-blue-500" />
              <span className="font-bold text-white">Chats</span>
            </motion.div>
            <motion.button
              onClick={() => setIsOpen(!isOpen)}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="text-slate-400 hover:text-white"
            >
              <ChevronDown size={20} className={isOpen ? "" : "rotate-180"} />
            </motion.button>
          </div>

          {/* New Chat Button */}
          <motion.button
            variants={currentVariation.contentVariants}
            animate={isOpen ? "open" : "closed"}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="m-4 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium flex items-center justify-center gap-2 transition-colors"
          >
            <Plus size={18} />
            <span>New Chat</span>
          </motion.button>

          {/* Chat List */}
          <div className="flex-1 overflow-y-auto">
            {chats.map((chat, i) => (
              <motion.div key={chat.id} layout>
                <motion.button
                  onClick={() => setExpandedChat(expandedChat === chat.id ? null : chat.id)}
                  className="w-full px-4 py-3 text-left hover:bg-slate-700 transition-colors border-b border-slate-700 flex items-center justify-between"
                  whileHover={{ paddingLeft: 20 }}
                >
                  <motion.div
                    variants={currentVariation.contentVariants}
                    animate={isOpen ? "open" : "closed"}
                    className="flex-1 min-w-0"
                  >
                    <p className="text-white font-medium truncate text-sm">{chat.title}</p>
                    <p className="text-slate-400 text-xs">{chat.messages} messages</p>
                  </motion.div>
                  <motion.div animate={{ rotate: expandedChat === chat.id ? 180 : 0 }} className="text-slate-400">
                    <ChevronDown size={16} />
                  </motion.div>
                </motion.button>

                <AnimatePresence>
                  {expandedChat === chat.id && isOpen && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      className="bg-slate-700/50 px-4 py-2 flex gap-2"
                    >
                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        className="flex-1 px-2 py-1 bg-slate-600 hover:bg-slate-500 text-white text-xs rounded transition-colors"
                      >
                        Edit
                      </motion.button>
                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={() => setChats(chats.filter((c) => c.id !== chat.id))}
                        className="px-2 py-1 bg-red-600/20 hover:bg-red-600/40 text-red-400 text-xs rounded transition-colors"
                      >
                        <Trash2 size={14} />
                      </motion.button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Main Content */}
        <div className="flex-1 p-6 flex flex-col justify-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center">
            <MessageSquare size={48} className="text-slate-600 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-white mb-2">{expandedChat ? "Chat Selected" : "Select a Chat"}</h3>
            <p className="text-slate-400">
              {expandedChat ? "Click on a chat to view messages" : "Choose a conversation to get started"}
            </p>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
