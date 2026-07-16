import CustomCursorLoader from "@/components/CustomCursorLoader";
import SmoothScroll from "@/components/SmoothScroll";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import ProjectsMarketing from "@/components/ProjectsMarketing";
import ProjectsPersonal from "@/components/ProjectsPersonal";
import Experience from "@/components/Experience";
import Education from "@/components/Education";
import Skills from "@/components/Skills";
import Analytics from "@/components/Analytics";
import Passions from "@/components/Passions";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <CustomCursorLoader />
      <SmoothScroll />
      <Navbar />
      <main>
        <Hero />
        <ProjectsMarketing />
        <ProjectsPersonal />
        <Experience />
        <Education />
        <Skills />
        <Analytics />
        <Passions />
      </main>
      <Footer />
    </>
  );
}
