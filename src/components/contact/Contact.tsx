import { motion } from "framer-motion";
import {
  IconBrandGithub,
  IconBrandLinkedin,
  IconMail,
} from "@tabler/icons-react";

import { Container } from "../shared/Container";
import { SectionTitle } from "../shared/SectionTitle";

export const Contact = () => {
  return (
    <section
      id="contact"
      className="py-32"
    >
      <Container>
        <SectionTitle
          icon={<IconMail size={18} />}
          label="Contact"
          description="Let's build something amazing together."
        />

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
          className="
            rounded-[32px]
            border
            border-white/10
            bg-white/5
            p-8
            backdrop-blur-xl
          "
        >
          <div className="grid gap-8 lg:grid-cols-2">
            <div>
              <h3 className="text-3xl font-bold">
                Let's Connect
              </h3>

              <p
                className="
                  mt-4
                  text-zinc-400
                  leading-relaxed
                "
              >
                Available for freelance projects,
                collaborations and full-time opportunities.
              </p>

              <div className="mt-8 flex gap-4">
                <a
                  href="#"
                  className="
                    rounded-full
                    border
                    border-white/10
                    p-3
                  "
                >
                  <IconBrandGithub />
                </a>

                <a
                  href="#"
                  className="
                    rounded-full
                    border
                    border-white/10
                    p-3
                  "
                >
                  <IconBrandLinkedin />
                </a>
              </div>
            </div>

            <form className="space-y-4">
              <input
                placeholder="Your Name"
                className="
                  w-full
                  rounded-2xl
                  border
                  border-white/10
                  bg-white/5
                  px-4
                  py-4
                  outline-none
                "
              />

              <input
                placeholder="Email"
                className="
                  w-full
                  rounded-2xl
                  border
                  border-white/10
                  bg-white/5
                  px-4
                  py-4
                  outline-none
                "
              />

              <textarea
                rows={5}
                placeholder="Message"
                className="
                  w-full
                  rounded-2xl
                  border
                  border-white/10
                  bg-white/5
                  px-4
                  py-4
                  outline-none
                "
              />

              <button
                className="
                  rounded-full
                  bg-gradient-to-r
                  from-violet-600
                  to-indigo-600
                  px-6
                  py-3
                "
              >
                Send Message
              </button>
            </form>
          </div>
        </motion.div>
      </Container>
    </section>
  );
};