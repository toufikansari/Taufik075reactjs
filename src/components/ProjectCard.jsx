function ProjectCard({ project }) {
  return (
    <div className="bg-white shadow-md rounded-lg p-5">

      <h2 className="text-2xl font-bold">
        {project.title}
      </h2>

      <p className="my-3 text-gray-600">
        {project.bio}
      </p>

      <div className="flex flex-wrap gap-2">

        {project.tags.map((tag, index) => (
          <span
            key={index}
            className="bg-green-100 text-green-700 px-3 py-1 rounded-full"
          >
            {tag}
          </span>
        ))}

      </div>

    </div>
  );
}

export default ProjectCard;