import SkillCard from "./SkillCard";

function SkillSection({ skills }) {
  return (
    <div className="my-10">

      <h1 className="text-3xl font-bold mb-6">
        My Skills
      </h1>

      <div className="grid md:grid-cols-2 gap-5">

        {skills.map((skill, index) => (
          <SkillCard
            key={index}
            skill={skill}
          />
        ))}

      </div>

    </div>
  );
}

export default SkillSection;