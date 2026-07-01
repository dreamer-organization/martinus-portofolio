import { AnimatePresence, motion } from "framer-motion";
import { Sparkle } from "lucide-react";
import { useEffect, useState } from "react";

interface Particle {
  id: number;
  x: number;
  y: number;
}

const colors = [
  "bg-violet-400",
  "bg-indigo-400",
  "bg-fuchsia-400",
];

export const MouseGlow = () => {
  const [mouse, setMouse] = useState({
    x: 0,
    y: 0,
  });

  const [particles, setParticles] = useState<Particle[]>([]);

  useEffect(() => {
    const move = (e: MouseEvent) => {
      setMouse({
        x: e.clientX,
        y: e.clientY,
      });

      const particle = {
        id: Date.now() + Math.random(),
        x: e.clientX,
        y: e.clientY,
      };

      setParticles((prev) => [
        ...prev.slice(-15),
        particle,
      ]);
    };

    window.addEventListener("mousemove", move);

    return () =>
      window.removeEventListener(
        "mousemove",
        move
      );
  }, []);

  return (
    <>
      {/* Main Glow */}
      <motion.div
        animate={{
          x: mouse.x - 250,
          y: mouse.y - 250,
        }}
        transition={{
          type: "spring",
          damping: 30,
          stiffness: 150,
        }}
        className="
          pointer-events-none
          fixed
          left-0
          top-0
          z-0
          h-[500px]
          w-[500px]
          rounded-full
          bg-violet-600/10
          blur-[120px]
        "
      />

      {/* Particles */}
      <AnimatePresence>
        {particles.map((particle) => (
          <motion.div
            key={particle.id}
            initial={{
              opacity: 1,
              scale: 1,
            }}
            animate={{
              opacity: 0,
              scale: 0,
              y: -30,
            }}
            exit={{
              opacity: 0,
            }}
            transition={{
              duration: 0.8,
              ease: "easeOut",
            }}
            // className="
            //   pointer-events-none
            //   fixed
            //   z-0
            //   h-2
            //   w-2
            //   rounded-full
            //   bg-violet-400
            //   blur-[1px]
            // "
            className={`
              pointer-events-none
              fixed
              z-0
              h-2
              w-2
              rounded-full
              blur-[1px]
              ${colors[Math.floor(Math.random() * colors.length)]}
            `}
            style={{
              left: particle.x,
              top: particle.y,
              width: Math.random() * 8 + 4,
              height: Math.random() * 8 + 4,
            }}
          >
            <Sparkle size={3} />
          </motion.div>
        ))}
      </AnimatePresence>
    </>
  );
};