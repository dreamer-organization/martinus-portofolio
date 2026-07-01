import { motion } from "framer-motion";

export const AuroraBackground = () => {
  return (
    <div className="absolute inset-0 overflow-hidden">
      <motion.div
        animate={{
          scale: [1, 1.15, 1],
          rotate: [0, 20, 0],
        }}
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="
          absolute
          left-1/2
          top-20
          h-[600px]
          w-[600px]
          -translate-x-1/2
          rounded-full
          bg-violet-600/20
          blur-[150px]
        "
      />

      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          rotate: [0, -20, 0],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="
          absolute
          right-0
          top-0
          h-[400px]
          w-[400px]
          rounded-full
          bg-cyan-500/10
          blur-[120px]
        "
      />

      <motion.div
        animate={{
          scale: [1, 1.3, 1],
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
        }}
        className="
          absolute
          bottom-0
          left-0
          h-[350px]
          w-[350px]
          rounded-full
          bg-fuchsia-500/10
          blur-[120px]
        "
      />
    </div>
  );
};