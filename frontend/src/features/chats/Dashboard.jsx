import { motion } from "framer-motion"; 
import React from 'react'


export const Dashboard = () => {
    const stars = Array.from({ length: 100 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 2 + 0.5,
      duration: Math.random() * 3 + 2,
      delay: Math.random() * 4,
    }));


  return <div className="relative min-h-screen overflow-hidden bg-[#030407] text-white">

      {/* Nebula glow */}
      <div className="absolute left-1/2 top-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-indigo-950/20 blur-[120px]" />

      {/* Stars */}
      {stars.map((star) => (
        <motion.div
          key={star.id}
          className="absolute rounded-full bg-white"
          style={{
            left: `${star.x}%`,
            top: `${star.y}%`,
            width: star.size,
            height: star.size,
          }}
          animate={{
            opacity: [0.15, 0.9, 0.15],
            scale: [0.8, 1.3, 0.8],
          }}
          transition={{
            duration: star.duration,
            delay: star.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}

      {/* Main content */}
      <div className="relative z-10 flex min-h-screen flex-col items-center justify-center px-6 text-center">

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          <p className="mb-5 text-xs tracking-[0.4em] text-zinc-500">
            A LITTLE SPACE TO EXPLORE
          </p>

          <h1 className="text-4xl font-light tracking-tight sm:text-6xl">
            Lost in <span className="text-zinc-500">space.</span>
          </h1>

          <p className="mx-auto mt-5 max-w-md text-sm leading-7 text-zinc-500">
            Sometimes, the best things begin with a little curiosity.
            Take a moment and explore the unknown.
          </p>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="mt-9 rounded-full border border-white/15 px-7 py-3 text-sm text-zinc-300 transition hover:border-white/40 hover:bg-white/5"
          >
            Explore the universe ↗
          </motion.button>
        </motion.div>

      </div>

      {/* Bottom caption */}
      <div className="absolute bottom-7 left-0 right-0 text-center">
        <span className="text-[10px] tracking-[0.35em] text-zinc-700">
          SOMEWHERE IN THE UNIVERSE · 001
        </span>
      </div>

    </div>
  
}

export default Dashboard
