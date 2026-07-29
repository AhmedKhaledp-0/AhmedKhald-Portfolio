import { skills } from "../../utils/constants";

const Skills = () => {
  const allSkills = skills[0].skills;

  return (
    <section
      id="skills"
      aria-label="Skills"
      className="relative py-16 lg:py-24 overflow-hidden bg-zinc-50 dark:bg-zinc-900"
    >
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-2">
            <span className="text-zinc-900 dark:text-zinc-100">
              Skills &
            </span>{" "}
            <span className="text-zinc-700 dark:text-zinc-300">
              Technologies
            </span>
          </h2>
        </div>

        <div className="max-w-6xl mx-auto flex flex-wrap justify-center gap-2">
          {allSkills.map((skill, i) => (
            <span
              key={i}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border border-zinc-200 dark:border-zinc-700/50 bg-zinc-100 dark:bg-zinc-800/40 text-zinc-700 dark:text-zinc-300 text-xs md:text-sm font-medium hover:bg-zinc-200 dark:hover:bg-zinc-700 transition-colors"
            >
              <skill.icon className="w-3.5 h-3.5 md:w-4 md:h-4" aria-hidden="true" />
              {skill.name}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
