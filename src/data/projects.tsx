import Image1 from '../assets/portofolio_1.png'
import Image2 from '../assets/portofolio_2.png'

export const projects = [
  {
    id: 1,
    title: "Tiketin",
    description:
      "Modern event ticketing platform with event discovery, ticket booking, digital payments, and user dashboards.",
    image: Image1,
    stack: [
      "Vite",
      "TypeScript",
      "Tailwind",
    ],
    demo: "https://tiketin-dev.vercel.app/",
    featured: true,
  },
  {
    id: 2,
    title: "Commission Art Platform",
    description:
      "Custom VTuber art, Live2D models, emotes, and stream overlays for creators and streamers.",
    image: Image2,
    stack: [
      "React",
      "Redux",
      "Framer Motion",
    ],
    demo: "https://vtuber-comissions.vercel.app/",
  },
  {
    id: 3,
    title: "Portfolio Website",
    description:
      "Interactive portfolio with premium animations.",
    image:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085",
    stack: [
      "Vite",
      "TS",
      "Tailwind",
    ],
    demo: "#",
  },
];