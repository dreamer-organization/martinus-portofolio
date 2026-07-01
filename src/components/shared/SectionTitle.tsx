import { ReactNode } from "react";

interface SectionTitleProps {
  icon?: ReactNode;
  label: string;
  description?: string;
}

export const SectionTitle = ({
  icon,
  label,
  description,
}: SectionTitleProps) => {
  return (
    <div className="mb-12">
      <div
        className="
          inline-flex
          items-center
          gap-2
          rounded-full
          border
          border-violet-500/20
          bg-violet-500/10
          px-4
          py-2
        "
      >
        {icon}

        <span className="text-sm font-medium">
          {label}
        </span>
      </div>

      <h2
        className="
          mt-5
          text-4xl
          font-bold
          md:text-5xl
        "
      >
        {label}
      </h2>

      {description && (
        <p
          className="
            mt-3
            max-w-2xl
            text-zinc-400
          "
        >
          {description}
        </p>
      )}
    </div>
  );
};