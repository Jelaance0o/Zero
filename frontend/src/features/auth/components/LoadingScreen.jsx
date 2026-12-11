import { motion } from "framer-motion";

const particles = Array.from({ length: 18 }, (_, i) => ({
  id: i,
  angle: (i / 18) * Math.PI * 2,
  distance: 45 + (i % 4) * 13,
  size: i % 3 === 0 ? 3 : 2,
  duration: 2.5 + (i % 5) * 0.4,
}));

export default function LoadingScreen() {
  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden bg-[#09090b] text-white">
      {/* Floating particles */}
      <div className="relative flex h-48 w-48 items-center justify-center">
        {particles.map((particle) => {
          const x = Math.cos(particle.angle) * particle.distance;
          const y = Math.sin(particle.angle) * particle.distance;

          return (
            <motion.span
              key={particle.id}
              className="absolute rounded-full bg-white"
              style={{
                width: particle.size,
                height: particle.size,
                x,
                y,
              }}
              animate={{
                x: [x, x * 1.35, x * 0.8, x],
                y: [y, y * 1.25, y * 0.85, y],
                opacity: [0.2, 0.9, 0.3, 0.2],
                scale: [0.7, 1.3, 0.8, 0.7],
              }}
              transition={{
                duration: particle.duration,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
          );
        })}

        {/* Center glow */}
        <motion.div
          className="absolute h-12 w-12 rounded-full bg-white/10 blur-xl"
          animate={{ scale: [1, 1.6, 1], opacity: [0.3, 0.7, 0.3] }}
          transition={{ duration: 2, repeat: Infinity }}
        />

        {/* Core */}
        <motion.div
          className="h-2 w-2 rounded-full bg-white shadow-[0_0_18px_5px_rgba(255,255,255,0.35)]"
          animate={{ opacity: [0.5, 1, 0.5], scale: [0.8, 1.2, 0.8] }}
          transition={{ duration: 1.8, repeat: Infinity }}
        />
      </div>

      {/* Loading text */}
      <motion.div
        className="mt-5 text-center"
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <p className="text-sm font-medium tracking-[0.25em] text-zinc-200">
          LOADING
        </p>
        <p className="mt-2 text-xs text-zinc-500">Getting things ready...</p>
      </motion.div>
    </div>
  );
}
