import { ReactNode } from "react";

interface ContainerProps {
  children: ReactNode;
  className?: string;
}

export const Container = ({
  children,
  className = "",
}: ContainerProps) => {
  return (
    <div
      className={`
        mx-auto
        max-w-7xl
        px-6
        lg:px-10
        ${className}
      `}
    >
      {children}
    </div>
  );
};