import { motion } from "framer-motion";
import { IconLayoutGrid } from "@tabler/icons-react";

import { projects } from "../../data/projects";
import { Container } from "../shared/Container";
import { SectionTitle } from "../shared/SectionTitle";
import { ProjectCard } from "./ProjectCard";

export const Projects = () => {
  // Membagi project menjadi grup berisi 3 item
  const projectGroups = [];

  for (let i = 0; i < projects.length; i += 3) {
    projectGroups.push(projects.slice(i, i + 3));
  }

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

        <div className="space-y-8">
          {projectGroups.map((group, groupIndex) => (
            <div
              key={groupIndex}
              className="space-y-6"
            >
              {/* Featured + Side */}
              <div className="grid gap-6 lg:grid-cols-3">
                {group[0] && (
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
                      duration: 0.5,
                    }}
                    viewport={{
                      once: true,
                    }}
                    className="lg:col-span-2"
                  >
                    <ProjectCard
                      {...group[0]}
                      featured
                    />
                  </motion.div>
                )}

                {group[1] && (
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
                      duration: 0.5,
                      delay: 0.1,
                    }}
                    viewport={{
                      once: true,
                    }}
                  >
                    <ProjectCard {...group[1]} />
                  </motion.div>
                )}
              </div>

              {/* Wide Project */}
              {group[2] && (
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
                    duration: 0.5,
                    delay: 0.2,
                  }}
                  viewport={{
                    once: true,
                  }}
                >
                  <ProjectCard {...group[2]} />
                </motion.div>
              )}
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
};