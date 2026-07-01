import { motion } from "framer-motion";
import {
  IconUser,
  IconBriefcase,
  IconMapPin,
  IconSchool,
  IconCode,
  IconRocket,
} from "@tabler/icons-react";

import { Container } from "../shared/Container";
import { SectionTitle } from "../shared/SectionTitle";
import { Counter } from "../shared/Counter";

const containerVariants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.1,
    },
  },
};

const cardVariants = {
  hidden: {
    opacity: 0,
    y: 80,
    scale: 0.96,
    filter: "blur(12px)",
  },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    filter: "blur(0px)",
    transition: {
      duration: 0.8,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const titleVariants = {
  hidden: {
    opacity: 0,
    y: 40,
  },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
    },
  },
};

export const About = () => {
  return (
    <section
      id="about"
      className="
        relative
        overflow-hidden
        py-32
      "
    >
      {/* Background Glow */}
      <motion.div
        animate={{
          scale: [1, 1.1, 1],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
        }}
        className="
          absolute
          left-1/2
          top-0
          h-[600px]
          w-[600px]
          -translate-x-1/2
          rounded-full
          bg-violet-500/10
          blur-[180px]
        "
      />

      <Container>
        {/* SECTION TITLE */}
        <motion.div
          variants={titleVariants}
          initial="hidden"
          whileInView="show"
          viewport={{
            once: false,
            amount: 0.3,
          }}
        >
          <SectionTitle
            icon={<IconUser size={18} />}
            label="About Me"
            description="Passionate Frontend Engineer focused on creating modern, scalable and delightful digital experiences."
          />
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{
            once: false,
            amount: 0.2,
          }}
          className="
            relative
            mt-12
            grid
            gap-5
            lg:grid-cols-4
          "
        >
          {/* INTRO */}
          <motion.div
            variants={cardVariants}
            whileHover={{
              y: -10,
              scale: 1.01,
            }}
            className="
              group
              relative
              lg:col-span-2

              rounded-3xl
              border
              border-slate-200
              bg-white/70

              p-8
              shadow-lg
              backdrop-blur-xl

              dark:border-white/10
              dark:bg-white/5
            "
          >
            <div
              className="
                absolute
                inset-0

                rounded-3xl

                bg-gradient-to-br
                from-violet-500/5
                via-fuchsia-500/5
                to-cyan-500/5

                opacity-0
                transition-all
                duration-500

                group-hover:opacity-100
              "
            />

            <div className="relative z-10">
              <h3 className="text-2xl font-bold">
                Frontend Engineer
              </h3>

              <p
                className="
                  mt-5
                  leading-relaxed
                  text-slate-600
                  dark:text-zinc-400
                "
              >
                I specialize in building scalable web
                applications using React, TypeScript,
                TailwindCSS and modern frontend
                architecture.

                My focus is creating fast,
                accessible, maintainable and visually
                engaging experiences.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                {[
                  "React",
                  "TypeScript",
                  "Next.js",
                  "Redux",
                  "Tailwind",
                  "Framer Motion",
                ].map((tech) => (
                  <motion.span
                    key={tech}
                    whileHover={{
                      y: -3,
                    }}
                    className="
                      rounded-full
                      bg-violet-500/10

                      px-4
                      py-2

                      text-sm
                      font-medium

                      text-violet-600
                      dark:text-violet-300
                    "
                  >
                    {tech}
                  </motion.span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* EXPERIENCE */}
          <motion.div
            variants={cardVariants}
            whileHover={{
              y: -10,
              scale: 1.03,
            }}
            className="
              rounded-3xl
              border
              border-slate-200
              bg-white/70

              p-8
              shadow-lg
              backdrop-blur-xl

              dark:border-white/10
              dark:bg-white/5
            "
          >
            <IconBriefcase
              size={34}
              className="mb-5 text-violet-500"
            />

            <Counter
              end={3}
              suffix="+"
              label="Years Experience"
            />
          </motion.div>

          {/* PROJECT */}
          <motion.div
            variants={cardVariants}
            whileHover={{
              y: -10,
              scale: 1.03,
            }}
            className="
              rounded-3xl
              border
              border-slate-200
              bg-white/70

              p-8
              shadow-lg
              backdrop-blur-xl

              dark:border-white/10
              dark:bg-white/5
            "
          >
            <IconRocket
              size={34}
              className="mb-5 text-cyan-500"
            />

            <Counter
              end={20}
              suffix="+"
              label="Projects Built"
            />
          </motion.div>

          {/* LOCATION */}
          <motion.div
            variants={cardVariants}
            whileHover={{
              y: -10,
            }}
            className="
              rounded-3xl
              border
              border-slate-200
              bg-white/70

              p-8
              shadow-lg
              backdrop-blur-xl

              dark:border-white/10
              dark:bg-white/5
            "
          >
            <IconMapPin
              size={34}
              className="mb-5 text-emerald-500"
            />

            <h3 className="text-xl font-semibold">
              Location
            </h3>

            <p className="mt-2 text-slate-500 dark:text-zinc-400">
              Indonesia
            </p>
          </motion.div>

          {/* EDUCATION */}
          <motion.div
            variants={cardVariants}
            whileHover={{
              y: -10,
            }}
            className="
              lg:col-span-2

              rounded-3xl
              border
              border-slate-200
              bg-white/70

              p-8
              shadow-lg
              backdrop-blur-xl

              dark:border-white/10
              dark:bg-white/5
            "
          >
            <IconSchool
              size={34}
              className="mb-5 text-blue-500"
            />

            <h3 className="text-xl font-semibold">
              Education
            </h3>

            <p className="mt-4 text-slate-600 dark:text-zinc-400">
              Bachelor Degree in Informatic Engineering
              with strong interest in software
              engineering, UI/UX design and modern
              frontend technologies.
            </p>
          </motion.div>

          {/* SPECIALIZATION */}
          <motion.div
            variants={cardVariants}
            whileHover={{
              y: -10,
            }}
            className="
              rounded-3xl
              border
              border-slate-200
              bg-white/70

              p-8
              shadow-lg
              backdrop-blur-xl

              dark:border-white/10
              dark:bg-white/5
            "
          >
            <IconCode
              size={34}
              className="mb-5 text-fuchsia-500"
            />

            <h3 className="font-semibold">
              Specialization
            </h3>

            <p className="mt-2 text-sm text-slate-500 dark:text-zinc-400">
              Frontend Development,
              UI Engineering,
              Performance Optimization
            </p>
          </motion.div>
        </motion.div>
      </Container>
    </section>
  );
};