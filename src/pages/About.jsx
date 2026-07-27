import Navbar from "../components/Navbar";
import AbtHero from "../components/AbtHero";
import SkillSection from "../components/SkillSection";
import ProjectSection from "../components/ProjectSection";
import data from "../data/data";

function About() {
  return (
    <div className="bg-gray-100 min-h-screen">

      <Navbar />

      <div className="container mx-auto px-6 py-6">

        <AbtHero />

        <SkillSection skills={data.skills} />

        <ProjectSection projects={data.projects} />

      </div>

    </div>
  );
}

export default About;