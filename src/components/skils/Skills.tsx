import { motion } from "framer-motion";
import { IconCode } from "@tabler/icons-react";
import Marquee from "react-fast-marquee";

import { skills } from "../../data/skills";

import { Container } from "../shared/Container";
import { SectionTitle } from "../shared/SectionTitle";
import { SkillCard } from "./SkillCard";
import { AuroraBackground } from "../hero/AuroraBackground";

const fadeUp = {
  hidden: {
    opacity: 0,
    y: 60,
    filter: "blur(10px)",
  },
  show: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: {
      duration: 0.8,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const cardVariants = {
  hidden: {
    opacity: 0,
    y: 80,
    scale: 0.95,
    filter: "blur(10px)",
  },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    filter: "blur(0px)",
    transition: {
      duration: 0.7,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

export const Skills = () => {
  return (
    <section
      id="skills"
      className="
        relative
        overflow-hidden
        py-32
        bg-[#030712]
        text-white
      "
    >
      <AuroraBackground />

      {/* Background Glow */}
      <div
        className="
          absolute
          left-1/2
          top-20
          h-[600px]
          w-[600px]
          -translate-x-1/2
          rounded-full
          bg-violet-500/10
          blur-[180px]
        "
      />

      <Container>
        {/* TITLE */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{
            once: false,
            amount: 0.3,
          }}
        >
          <SectionTitle
            icon={<IconCode size={18} />}
            label="Skills"
            description="Technologies and tools I use every day."
          />
        </motion.div>

        {/* MARQUEE */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{
            once: false,
            amount: 0.3,
          }}
          className="mt-12"
        >
          <Marquee
            speed={40}
            gradient={false}
            pauseOnHover
          >
            {skills.map((skill) => (
              <div
                key={skill.name}
                className="mx-3"
              >
                <SkillCard
                  name={skill.name}
                  Icon={skill.icon}
                />
              </div>
            ))}
          </Marquee>
        </motion.div>

        {/* FEATURED SKILLS */}
        <div
          className="
    mt-14
    grid
    gap-5
    md:grid-cols-2
    lg:grid-cols-4
  "
        >
          {skills.slice(0, 4).map((skill, index) => {
            const Icon = skill.icon;

            return (
              <motion.div
                key={skill.name}
                variants={cardVariants}
                initial="hidden"
                whileInView="show"
                viewport={{
                  once: false,
                  amount: 0.3,
                }}
                transition={{
                  delay: index * 0.12,
                }}
                whileHover={{
                  y: -10,
                  scale: 1.03,
                }}
                className="
          group
          relative
          overflow-hidden

          rounded-3xl
          border
          border-white/10

          bg-white/5
          p-8

          backdrop-blur-xl
        "
              >
                {/* Glow */}
                <div
                  className="
            absolute
            inset-0

            opacity-0
            transition-all
            duration-500

            group-hover:opacity-100

            bg-gradient-to-br
            from-violet-500/10
            via-cyan-500/10
            to-transparent
          "
                />

                <div className="relative z-10">
                  <motion.div
                    whileHover={{
                      rotate: 8,
                      scale: 1.1,
                    }}
                    className="
              flex
              h-14
              w-14
              items-center
              justify-center

              rounded-2xl
              bg-violet-500/10
            "
                  >
                    <Icon
                      size={30}
                      className="text-violet-400"
                    />
                  </motion.div>

                  <h3
                    className="
              mt-5
              text-lg
              font-semibold
            "
                  >
                    {skill.name}
                  </h3>

                  <p
                    className="
              mt-2
              text-sm
              text-zinc-400
            "
                  >
                    Professional experience building
                    production-ready applications.
                  </p>

                  <div
                    className="
              mt-5
              h-2
              overflow-hidden
              rounded-full
              bg-zinc-800
            "
                  >
                    <motion.div
                      initial={{
                        width: 0,
                      }}
                      whileInView={{
                        width: "90%",
                      }}
                      viewport={{
                        once: false,
                        amount: 0.3,
                      }}
                      transition={{
                        duration: 1.2,
                        delay: index * 0.15,
                      }}
                      className="
                h-full
                rounded-full

                bg-gradient-to-r
                from-violet-500
                via-fuchsia-500
                to-cyan-500
              "
                    />
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </Container>
    </section>
  );
};