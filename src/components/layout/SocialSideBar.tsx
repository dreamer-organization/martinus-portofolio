import { motion } from "framer-motion";
import {
  IconBrandGithub,
  IconBrandLinkedin,
  IconMail,
} from "@tabler/icons-react";

const socials = [
  {
    icon: IconBrandGithub,
    href: "https://github.com/Martinus21",
    label: "Github",
  },
  {
    icon: IconBrandLinkedin,
    href: "https://www.linkedin.com/in/martinus-richard-ticoalu",
    label: "LinkedIn",
  },
  {
    icon: IconMail,
    href: "mailto:martinusrichard12@gmail.com",
    label: "Email",
  },
];

export const SocialSidebar = () => {
  return (
    <motion.div
      initial={{
        opacity: 0,
        x: -50,
      }}
      animate={{
        opacity: 1,
        x: 0,
      }}
      transition={{
        duration: 0.8,
        delay: 1,
      }}
      className="
        fixed
        left-8
        top-1/2
        z-40
        hidden
        -translate-y-1/2
        lg:flex
        flex-col
        items-center
        gap-5
      "
    >
      {socials.map((social) => {
        const Icon = social.icon;

        return (
          <motion.a
            key={social.label}
            href={social.href}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{
              scale: 1.15,
              y: -4,
            }}
            whileTap={{
              scale: 0.95,
            }}
            className="
              group
              relative
            "
          >
            <div
              className="
                flex
                h-12
                w-12
                items-center
                justify-center
                rounded-full

                border
                border-slate-200

                bg-white/80

                shadow-md

                backdrop-blur-xl

                transition-all

                dark:border-slate-700
                dark:bg-slate-900/80

                dark:text-white
              "
            >
              <Icon size={20} />
            </div>

            {/* Tooltip */}
            <span
              className="
                absolute
                left-16
                top-1/2

                -translate-y-1/2

                whitespace-nowrap

                rounded-lg

                bg-slate-900
                px-3
                py-1.5

                text-xs
                text-white

                opacity-0

                transition-all

                group-hover:opacity-100
              "
            >
              {social.label}
            </span>
          </motion.a>
        );
      })}

      {/* Vertical Line */}
      <motion.div
        initial={{
          height: 0,
        }}
        animate={{
          height: 120,
        }}
        transition={{
          delay: 1.3,
          duration: 0.8,
        }}
        className="
          mt-2
          w-px
          bg-gradient-to-b
          from-violet-500
          to-transparent
        "
      />
    </motion.div>
  );
};