import { motion } from "framer-motion";

interface SkillCardProps {
  name: string;
  Icon: any;
}

export const SkillCard = ({
  name,
  Icon,
}: SkillCardProps) => {
  return (
    <motion.div
      whileHover={{
        y: -10,
        scale: 1.05,
      }}
      className="
        group
        mx-3
        flex
        min-w-[180px]
        items-center
        gap-4
        rounded-2xl
        border
        border-white/10
        bg-white/5
        px-6
        py-5
        backdrop-blur-xl
      "
    >
      <Icon
        size={32}
        className="
          text-violet-400
          transition
          group-hover:rotate-12
        "
      />

      <span className="font-medium">
        {name}
      </span>
    </motion.div>
  );
};