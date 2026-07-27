function SkillCard({ skill }) {
  return (
    <div className="bg-white shadow-md rounded-lg p-5">

      <h2 className="text-xl font-bold mb-4">
        {skill.title}
      </h2>

      <div className="flex flex-wrap gap-3">

        {skill.items.map((item, index) => (
          <span
            key={index}
            className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full"
          >
            {item}
          </span>
        ))}

      </div>

    </div>
  );
}

export default SkillCard;