import { motion } from "framer-motion";
import { IconLayoutGrid } from "@tabler/icons-react";

import { projects } from "../../data/projects";
import { Container } from "../shared/Container";
import { SectionTitle } from "../shared/SectionTitle";
import { ProjectCard } from "./ProjectCard";

export const Projects = () => {
  return (
    <section
      id="projects"
      className="py-32"
    >
      <Container>
        <SectionTitle
          icon={<IconLayoutGrid size={18} />}
          label="Projects"
          description="Selected projects and products I have built."
        />

        <div className="grid gap-6 lg:grid-cols-3">
          {/* Featured */}
          <motion.div
            initial={{
              opacity: 0,
              y: 30,
            }}
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            viewport={{
              once: true,
            }}
            className="lg:col-span-2"
          >
            <ProjectCard
              {...projects[0]}
              featured
            />
          </motion.div>

          {/* Side Project */}
          <motion.div
            initial={{
              opacity: 0,
              y: 30,
            }}
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              delay: 0.1,
            }}
            viewport={{
              once: true,
            }}
          >
            <ProjectCard
              {...projects[1]}
            />
          </motion.div>

          <motion.div
            initial={{
              opacity: 0,
              y: 30,
            }}
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              delay: 0.2,
            }}
            viewport={{
              once: true,
            }}
            className="lg:col-span-3"
          >
            <ProjectCard
              {...projects[2]}
            />
          </motion.div>
        </div>
      </Container>
    </section>
  );
};