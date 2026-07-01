import { About } from "../components/about/About";
import { Experience } from "../components/experience/Experience";
import { Hero } from "../components/hero/Hero";
import { Footer } from "../components/layout/Footer";
import { Navbar } from "../components/layout/Navbar";
import { SocialSidebar } from "../components/layout/SocialSideBar";
import { Projects } from "../components/projects/Projects";
import { BackgroundGrid } from "../components/shared/BackgroundGrid";
import { MouseGlow } from "../components/shared/MouseGlow";
import { NoiseOverlay } from "../components/shared/NoiseOverlay";
import { PageLoader } from "../components/shared/PageLoader";
import { ScrollProgress } from "../components/shared/ScrollProgress";
import { Skills } from "../components/skils/Skills";
import { useLenis } from "../hooks/useLenis";

export default function Home() {
  useLenis();

  return (
    <main className="relative min-h-screen overflow-hidden">
      <PageLoader />

      {/* <CustomCursor /> */}

      <SocialSidebar />

      <BackgroundGrid />

      <NoiseOverlay />

      <ScrollProgress />

      <MouseGlow />

      <Navbar />

      {/* Hero akan masuk Tahap 2 */}

      <Hero />

      <About />

      <Skills />

      <Projects />

      <Experience />

      {/* <Contact /> */}

      <Footer />
    </main>
  );
}