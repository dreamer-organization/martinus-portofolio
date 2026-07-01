import { motion } from "framer-motion";
import Tilt from "react-parallax-tilt";
import {
  IconExternalLink,
} from "@tabler/icons-react";

interface ProjectCardProps {
  title: string;
  description: string;
  image: string;
  stack: string[];
  demo: string;
  featured?: boolean;
}

export const ProjectCard = ({
  title,
  description,
  image,
  stack,
  demo,
  featured,
}: ProjectCardProps) => {
  return (
    <Tilt
      tiltMaxAngleX={8}
      tiltMaxAngleY={8}
      glareEnable
      glareMaxOpacity={0.15}
      scale={1.02}
    >
      <motion.div
        whileHover={{
          y: -8,
        }}
        className={`
          group
          relative
          overflow-hidden
          rounded-[32px]
          border
          border-[#0F172A]/10
          bg-[#0F172A]/5
          backdrop-blur-xl
          h-full
          ${
            featured
              ? "min-h-[520px]"
              : "min-h-[420px]"
          }
        `}
      >
        {/* Image */}
        <div className="overflow-hidden">
          <img
            src={image}
            alt={title}
            className="
              h-[260px]
              w-full
              object-cover
              transition
              duration-700
              group-hover:scale-110
            "
          />
        </div>

        {/* Content */}
        <div className="p-6">
          <h3
            className="
              text-2xl
              font-bold
            "
          >
            {title}
          </h3>

          <p
            className="
              mt-3
              text-zinc-800
              leading-relaxed
              text-sm
            "
          >
            {description}
          </p>

          <div className="mt-5 flex flex-wrap gap-2">
            {stack.map((item) => (
              <span
                key={item}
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
                {item}
              </span>
            ))}
          </div>

          <div className="mt-6 flex gap-3">
            <a
              href={demo}
              className="
                flex
                items-center
                gap-2
                rounded-full
                bg-gradient-to-r
                from-violet-600
                to-indigo-600
                text-white
                px-4
                py-2
                text-sm
              "
              target="_blank"
            >
              <IconExternalLink size={16} />
              Demo
            </a>
          </div>
        </div>

        {/* Hover Border Glow */}
        <div
          className="
            pointer-events-none
            absolute
            inset-0
            opacity-0
            transition-opacity
            duration-500
            group-hover:opacity-100
          "
        >
          <div
            className="
              absolute
              inset-0
              rounded-[32px]
              border
              border-violet-500/50
            "
          />
        </div>
      </motion.div>
    </Tilt>
  );
};