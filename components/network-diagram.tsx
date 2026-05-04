"use client"

import { motion } from "framer-motion"
import { Users, Cpu, Layers } from "lucide-react"

export function NetworkDiagram() {
  return (
    <div className="neo-border neo-shadow bg-card p-10 flex flex-col items-center">

      <h3 className="font-display text-xl uppercase mb-2">
        The AI Network Layer
      </h3>

      <p className="text-muted-foreground text-center max-w-md mb-10">
        AI1Net acts as a unified layer between users and AI systems —
        simplifying access, enabling interoperability, and creating a shared AI economy.
      </p>

      <div className="relative flex items-center justify-between w-full max-w-4xl">

        {/* USERS */}
        <motion.div
          initial={{ x: -40, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          className="neo-border neo-shadow bg-muted p-6 text-center w-40"
        >
          <Users className="mx-auto mb-2 h-6 w-6 text-primary" />
          Users
        </motion.div>

        {/* AI1NET */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="neo-border neo-shadow bg-primary text-primary-foreground p-8 text-center w-52 z-10"
        >
          <Layers className="mx-auto mb-2 h-7 w-7" />
          AI1Net
        </motion.div>

        {/* AI */}
        <motion.div
          initial={{ x: 40, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="neo-border neo-shadow bg-muted p-6 text-center w-40"
        >
          <Cpu className="mx-auto mb-2 h-6 w-6 text-primary" />
          AI Systems
        </motion.div>

        {/* Lines */}
        <motion.div
          className="absolute left-[22%] top-1/2 h-[2px] bg-foreground"
          initial={{ width: 0 }}
          animate={{ width: "18%" }}
        />

        <motion.div
          className="absolute right-[22%] top-1/2 h-[2px] bg-foreground"
          initial={{ width: 0 }}
          animate={{ width: "18%" }}
          transition={{ delay: 0.3 }}
        />

        {/* Flow dots */}
        <motion.div
          className="absolute left-[30%] top-1/2 h-2 w-2 bg-primary"
          animate={{ x: [0, 40, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
        />

        <motion.div
          className="absolute right-[30%] top-1/2 h-2 w-2 bg-primary"
          animate={{ x: [0, -40, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
        />

      </div>
    </div>
  )
}