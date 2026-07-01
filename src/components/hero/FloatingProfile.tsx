import { motion } from "framer-motion";

export const FloatingProfile = () => {
  return (
    <motion.div
      animate={{
        y: [0, -15, 0],
      }}
      transition={{
        duration: 5,
        repeat: Infinity,
      }}
      className="relative"
    >
      <div
        className="
          absolute
          inset-0
          rounded-[40px]
          bg-violet-500/20
          blur-3xl
        "
      />

      <div
        className="
          relative
          overflow-hidden
          rounded-[40px]
          border
          border-white/10
          bg-white/5
          backdrop-blur-xl
        "
      >
        <img
          src="/fotoku-martinus.png"
          alt="profile"
          className="
            w-[320px]
            md:w-[420px]
            object-cover
          "
        />
      </div>
    </motion.div>
  );
};