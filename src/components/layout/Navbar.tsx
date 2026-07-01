import { motion } from "framer-motion";
import { useEffect, useState } from "react";

const menus = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  // { id: "contact", label: "Contact" },
];

const navbarStyles: Record<string, string> = {
  home: `
    bg-white/5
  `,
  about: `
    bg-violet-100/80
    border-violet-200/70
  `,
  skills: `
    bg-white/5
  `,
  projects: `
    bg-violet-100/80
    border-violet-200/70
  `,
  experience: `
    bg-white/5
  `,
  contact: `
    bg-white/5
  `,
};

export const Navbar = () => {
  const [active, setActive] = useState("home");
  useEffect(() => {
    const sections = document.querySelectorAll("section");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        });
      },
      {
        threshold: 0.3,
      }
    );

    sections.forEach((section) =>
      observer.observe(section)
    );

    return () => observer.disconnect();
  }, []);

  return (
    <motion.nav
      initial={{
        y: -100,
        opacity: 0,
      }}
      animate={{
        y: 0,
        opacity: 1,
      }}
      transition={{
        duration: 0.6,
      }}
      className="
        fixed
        left-1/2
        top-6
        z-50
        -translate-x-1/2
      "
    >
      <motion.div
        animate={{
          scale: 1,
        }}
        transition={{
          duration: 0.3,
        }}
        className={`
          flex
          items-center
          gap-8
          rounded-full
          border
          border-white/10
          px-8
          py-4
          backdrop-blur-xl
          ${navbarStyles[active]}
        `}
      >
        <h2
          className="
            text-lg
            font-black
            bg-gradient-to-r
            from-violet-500
            to-indigo-500
            bg-clip-text
            text-transparent
          "
        >
          MR.
        </h2>

        {
          menus.map((menu) => (
            <a
              key={menu.id}
              href={`#${menu.id}`}
              className="
                relative
                px-4
                py-2
                text-sm
              "
            >
              {active === menu.id && (
                <motion.div
                  layoutId="navbar-active"
                  className="
                    absolute
                    inset-0
                    rounded-full
                    bg-purple-200
                  "
                  transition={{
                    type: "spring",
                    stiffness: 300,
                    damping: 30,
                  }}
                />
              )}

              <span
                className={`
                  relative z-10
                  ${active === menu.id
                    ? "text-violet-600 font-medium"
                    : "text-slate-500"
                  }
                `}
              >
                {menu.label}
              </span>
            </a>
          ))
        }

        <a href={`mailto:martinusrichard12@gmail.com
?subject=Project%20Inquiry
&body=Hello%20Martinus,%0D%0A%0D%0AI%20would%20like%20to%20discuss%20a%20project%20with%20you.%0D%0A`}>
          <button
            className="
      rounded-full
      bg-gradient-to-r
      from-violet-600
      to-indigo-600
      px-5
      py-2
      text-sm
      font-medium
      transition
      hover:scale-105
      text-white
    "
          >
            Contact Me
          </button>
        </a>

      </motion.div>
    </motion.nav>
  );
};