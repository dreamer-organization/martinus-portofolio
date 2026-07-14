import Image1 from '../assets/portofolio_1.png'
import Image2 from '../assets/portofolio_2.png'
import Image3 from '../assets/portofolio_3.png'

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
  {
    id: 3,
    title: "Wakaf Majoris",
    description:
      "This website is a digital crowdfunding platform designed to facilitate public contributions through two main financial instruments: fiat currency (Rupiah) and Sharia shares. Managed professionally by Majoris Asset Management, the platform aims to provide a secure, transparent, and seamless experience for donors who want to turn their investments into lasting social impact.",
    image: Image3,
    stack: [
      "Vite",
      "TS",
      "Tailwind",
      "Framer Motion"
    ],
    demo: "#",
  },
];