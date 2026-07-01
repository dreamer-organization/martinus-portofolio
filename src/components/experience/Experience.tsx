import { motion } from "framer-motion";
import { IconBriefcase } from "@tabler/icons-react";

import { experiences } from "../../data/experiences";
import { Container } from "../shared/Container";
import { SectionTitle } from "../shared/SectionTitle";
import { AuroraBackground } from "../hero/AuroraBackground";

export const Experience = () => {
  return (
    <section
      id="experience"
      className="py-32 relative
        flex
        min-h-screen
        items-center
        overflow-hidden
        bg-[#030712]
        text-white"
    >
      <AuroraBackground />
      <Container>
        <SectionTitle
          icon={<IconBriefcase size={18} />}
          label="Experience"
          description="Professional journey and career growth."
        />

        <div className="relative">
          <div
            className="
              absolute
              left-4
              top-0
              h-full
              w-px
              bg-white/10
            "
          />

          {experiences.map((item, index) => (
            <motion.div
              key={index}
              initial={{
                opacity: 0,
                x: -50,
              }}
              whileInView={{
                opacity: 1,
                x: 0,
              }}
              viewport={{
                once: true,
              }}
              transition={{
                duration: 0.5,
                delay: index * 0.1,
              }}
              className="
                relative
                mb-12
                pl-14
              "
            >
              <div
                className="
                  absolute
                  left-0
                  top-2
                  h-8
                  w-8
                  rounded-full
                  border
                  border-violet-500
                  bg-[#030712]
                "
              />

              <span
                className="
                  text-sm
                  text-violet-400
                "
              >
                {item.year}
              </span>

              <h3
                className="
                  mt-2
                  text-2xl
                  font-bold
                "
              >
                {item.role}
              </h3>

              <p className="text-zinc-300">
                {item.company}
              </p>

              <p
                className="
                  mt-4
                  max-w-2xl
                  text-zinc-300
                "
              >
                {item.description}
              </p>

              <div className="mt-4 flex flex-wrap gap-2">
                {item.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="
                      rounded-full
                      border
                      border-violet-500/20
                      bg-violet-500/10
                      px-3
                      py-1
                      text-xs
                    "
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
};