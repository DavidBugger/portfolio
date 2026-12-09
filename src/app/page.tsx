import HeroExpertiseStage from "@/app/components/sections/HeroExpertiseStage";
import About from "@/app/components/sections/About";
import Services from "@/app/components/sections/services";
import Projects from "@/app/components/sections/Projects";
import WorkProcess from "@/app/components/sections/WorkProcess";
import Contact from "@/app/components/sections/Contact";

export default function Home() {
  return (
    <>
      <HeroExpertiseStage />
      <About />
      <Services />
      <Projects />
      <WorkProcess />
      <Contact />
    </>
  );
}
