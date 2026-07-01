import {
  motion,
  useScroll,
  useTransform,
} from "framer-motion";

import {
  IconArrowRight,
  IconBrandGithub,
  IconBrandLinkedin,
  IconBrandReact,
  IconBrandTypescript,
  IconBrandTailwind,
} from "@tabler/icons-react";

import { AuroraBackground } from "./AuroraBackground";
import { FloatingProfile } from "./FloatingProfile";
import { ScrollIndicator } from "./ScrollIndicator";

const containerVariants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: {
    opacity: 0,
    y: 40,
    filter: "blur(10px)",
  },
  show: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: {
      duration: 0.8,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  },
};

export const Hero = () => {
  const { scrollY } = useScroll();

  const heroOpacity = useTransform(
    scrollY,
    [0, 500],
    [1, 0]
  );

  const heroScale = useTransform(
    scrollY,
    [0, 500],
    [1, 0.92]
  );

  const heroY = useTransform(
    scrollY,
    [0, 500],
    [0, 120]
  );

  const imageY = useTransform(
    scrollY,
    [0, 1000],
    [0, -120]
  );

  const imageRotate = useTransform(
    scrollY,
    [0, 1000],
    [0, 8]
  );

  const titleY = useTransform(
    scrollY,
    [0, 500],
    [0, -50]
  );

  const indicatorOpacity = useTransform(
    scrollY,
    [0, 200],
    [1, 0]
  );

  return (
    <section
      id="home"
      className="
        relative
        flex
        min-h-screen
        items-center
        overflow-hidden
        bg-[#030712]
        text-white
      "
    >
      <AuroraBackground />

      <motion.div
        style={{
          opacity: heroOpacity,
          scale: heroScale,
          y: heroY,
        }}
        className="
          relative
          z-10
          mx-auto
          grid
          w-full
          max-w-7xl
          gap-16
          px-6
          pt-32
          lg:grid-cols-2
          lg:items-center
        "
      >
        {/* LEFT */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="show"
        >
          <motion.div
            variants={itemVariants}
            className="
              inline-flex
              items-center
              gap-2
              rounded-full
              border
              border-emerald-500/20
              bg-emerald-500/10
              px-4
              py-2
            "
          >
            <span
              className="
                h-2
                w-2
                rounded-full
                bg-emerald-500
                animate-pulse
              "
            />
            Available for work and freelance
          </motion.div>

          <motion.h1
            variants={itemVariants}
            style={{
              y: titleY,
            }}
            className="
              mt-8
              text-5xl
              font-black
              leading-tight
              md:text-7xl
            "
          >
            Martinus
            <br />

            <span
              className="
                bg-gradient-to-r
                from-violet-400
                via-fuchsia-400
                to-cyan-400
                bg-[length:300%_300%]
                bg-clip-text
                text-transparent
                animate-gradient
              "
            >
              Richard
            </span>
          </motion.h1>

          <motion.h2
            variants={itemVariants}
            className="
              mt-4
              text-xl
              font-semibold
              text-violet-400
              md:text-3xl
            "
          >
            Frontend Developer
          </motion.h2>

          <motion.p
            variants={itemVariants}
            className="
              mt-8
              max-w-xl
              text-lg
              leading-relaxed
              text-zinc-400
            "
          >
            I build modern, scalable and responsive web
            applications using React, TypeScript,
            TailwindCSS, Redux Toolkit and Framer Motion.
          </motion.p>

          {/* CTA */}
          <motion.div
            variants={itemVariants}
            className="mt-10 flex flex-wrap gap-4"
          >
            <motion.a
              whileHover={{
                scale: 1.05,
              }}
              whileTap={{
                scale: 0.95,
              }}
              href="/martinus-Frontend-Developer-CV.pdf"
              target="_blank"
              rel="noreferrer"
              className="
                flex
                items-center
                gap-2
                rounded-full
                bg-gradient-to-r
                from-violet-600
                to-indigo-600
                px-6
                py-3
                font-medium
                shadow-lg
              "
            >
              Download CV

              <motion.div
                animate={{
                  x: [0, 5, 0],
                }}
                transition={{
                  repeat: Infinity,
                  duration: 1.5,
                }}
              >
                <IconArrowRight size={18} />
              </motion.div>
            </motion.a>

            <motion.a
              whileHover={{
                scale: 1.05,
              }}
              href="#projects"
              className="
                rounded-full
                border
                border-white/10
                bg-white/5
                px-6
                py-3
                backdrop-blur-xl
              "
            >
              View Projects
            </motion.a>
          </motion.div>

          {/* SOCIAL */}
          <motion.div
            variants={itemVariants}
            className="mt-10 flex gap-4"
          >
            {[IconBrandGithub, IconBrandLinkedin].map(
              (Icon, index) => (
                <motion.a
                  key={index}
                  whileHover={{
                    y: -5,
                    scale: 1.1,
                  }}
                  whileTap={{
                    scale: 0.95,
                  }}
                  href="#"
                  className="
                    rounded-full
                    border
                    border-white/10
                    p-3
                    transition
                    hover:border-violet-500
                  "
                >
                  <Icon size={20} />
                </motion.a>
              )
            )}
          </motion.div>

          {/* STATS */}
          <motion.div
            variants={itemVariants}
            className="
              mt-12
              grid
              grid-cols-3
              gap-6
            "
          >
            {[
              {
                value: "3+",
                label: "Years",
              },
              {
                value: "20+",
                label: "Projects",
              },
              {
                value: "10+",
                label: "Skills",
              },
            ].map((item) => (
              <motion.div
                key={item.label}
                whileHover={{
                  y: -5,
                }}
                className="
                  rounded-2xl
                  border
                  border-white/10
                  bg-white/5
                  p-4
                  backdrop-blur-xl
                "
              >
                <h3 className="text-2xl font-bold">
                  {item.value}
                </h3>

                <p className="text-sm text-zinc-500">
                  {item.label}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>

        {/* RIGHT */}
        <motion.div
          initial={{
            opacity: 0,
            scale: 0.8,
            x: 100,
          }}
          animate={{
            opacity: 1,
            scale: 1,
            x: 0,
          }}
          transition={{
            duration: 1,
            delay: 0.6,
          }}
          style={{
            y: imageY,
            rotate: imageRotate,
          }}
          className="
            relative
            flex
            justify-center
          "
        >
          <FloatingProfile />

          {/* React */}
          <motion.div
            animate={{
              y: [0, -15, 0],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
            }}
            className="
              absolute
              left-0
              top-16
              flex
              items-center
              gap-2
              rounded-full
              border
              border-cyan-500/20
              bg-cyan-500/10
              px-4
              py-2
              backdrop-blur-xl
            "
          >
            <IconBrandReact size={18} />
            React
          </motion.div>

          {/* TS */}
          <motion.div
            animate={{
              y: [0, 20, 0],
            }}
            transition={{
              duration: 5,
              repeat: Infinity,
            }}
            className="
              absolute
              right-0
              top-40
              flex
              items-center
              gap-2
              rounded-full
              border
              border-blue-500/20
              bg-blue-500/10
              px-4
              py-2
              backdrop-blur-xl
            "
          >
            <IconBrandTypescript size={18} />
            TypeScript
          </motion.div>

          {/* Tailwind */}
          <motion.div
            animate={{
              y: [0, -10, 0],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
            }}
            className="
              absolute
              bottom-10
              left-8
              flex
              items-center
              gap-2
              rounded-full
              border
              border-sky-500/20
              bg-sky-500/10
              px-4
              py-2
              backdrop-blur-xl
            "
          >
            <IconBrandTailwind size={18} />
            Tailwind
          </motion.div>
        </motion.div>
      </motion.div>

      <motion.div
        style={{
          opacity: indicatorOpacity,
        }}
      >
        <ScrollIndicator />
      </motion.div>
    </section>
  );
};