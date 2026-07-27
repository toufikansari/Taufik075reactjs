import ProjectCard from "./ProjectCard";

function ProjectSection({ projects }) {
  return (
    <div className="my-10">

      <h1 className="text-3xl font-bold mb-6">
        My Projects
      </h1>

      <div className="grid md:grid-cols-2 gap-5">

        {projects.map((project, index) => (
          <ProjectCard
            key={index}
            project={project}
          />
        ))}

      </div>

    </div>
  );
}

export default ProjectSection;