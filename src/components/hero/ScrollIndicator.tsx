import { motion } from "framer-motion";

export const ScrollIndicator = () => {
  return (
    <motion.div
      animate={{
        y: [0, 10, 0],
      }}
      transition={{
        repeat: Infinity,
        duration: 1.8,
      }}
      className="
        absolute
        bottom-8
        left-1/2
        -translate-x-1/2
      "
    >
      <div
        className="
          flex
          flex-col
          items-center
          gap-2
          text-zinc-500
        "
      >
        <span className="text-xs uppercase tracking-widest">
          Scroll
        </span>

        <div
          className="
            h-10
            w-6
            rounded-full
            border
            border-white/20
            flex
            justify-center
            pt-2
          "
        >
          <motion.div
            animate={{
              y: [0, 12, 0],
            }}
            transition={{
              repeat: Infinity,
              duration: 1.5,
            }}
            className="
              h-2
              w-2
              rounded-full
              bg-white
            "
          />
        </div>
      </div>
    </motion.div>
  );
};