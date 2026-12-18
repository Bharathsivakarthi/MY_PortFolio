const skillGroups = [
  {
    title: "Frontend",
    icon: "◈",
    accent: "#2dd4bf",
    skills: ["HTML", "CSS", "JavaScript", "TypeScript", "React.js", "Next.js"],
  },
  {
    title: "Backend",
    icon: "◆",
    accent: "#38bdf8",
    skills: ["Node.js", "Express.js", "NestJS", "Python", "Django"],
  },
  {
    title: "Databases",
    icon: "▣",
    accent: "#a78bfa",
    skills: ["PostgreSQL", "MySQL", "MongoDB", "Prisma"],
  },
  {
    title: "Tools",
    icon: "◇",
    accent: "#f472b6",
    skills: ["Git", "GitHub","Postman", "Docker", "VS Code"],
  },
];

const Skills = () => {
  return (
    <section className="section skills" id="skills">
      <div className="skills-header">
        <p className="section-label">WHAT I WORK WITH</p>
        <h2>
          My <span className="gradient-text">Skills</span>
        </h2>
        <p className="skills-subtitle">
          A toolkit refined across frontend, backend and data layers —
          built for shipping full-stack products end to end.
        </p>
      </div>

      <div className="skills-grid">
        {skillGroups.map((group) => (
          <div
            className="skill-group"
            key={group.title}
            style={{ "--group-accent": group.accent } as React.CSSProperties  & { "--group-accent": string } }
          >
            <div className="skill-group-header">
              <span className="skill-icon">{group.icon}</span>
              <h3>{group.title}</h3>
              <span className="skill-count">{group.skills.length}</span>
            </div>

            <div className="skill-pills">
              {group.skills.map((skill) => (
                <span className="skill-pill" key={skill}>
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skills;