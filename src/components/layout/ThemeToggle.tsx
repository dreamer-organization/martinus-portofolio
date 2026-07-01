import {
  IconMoon,
  IconSun,
} from "@tabler/icons-react";

import { useTheme } from "../../context/ThemeProvider";

export const ThemeToggle = () => {
  const {
    theme,
    toggleTheme,
  } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      className="
        flex
        h-10
        w-10
        items-center
        justify-center
        rounded-full
        border
        border-slate-200
        bg-white
        dark:border-slate-700
        dark:bg-slate-900
      "
    >
      {theme === "light" ? (
        <IconMoon size={18} />
      ) : (
        <IconSun size={18} />
      )}
    </button>
  );
};