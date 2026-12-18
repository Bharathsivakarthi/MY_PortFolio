const About = () => {
  const stats = [
    { value: "5", label: "Projects Built" },
    { value: "2+", label: "Years Coding" },
    { value: "6+", label: "Technologies" },
    { value: "∞", label: "Curiosity" },
  ];

  const techGroups = [
    {
      title: "Frontend",
      items: ["React", "Next.js", "TypeScript", "Tailwind CSS"],
    },
    {
      title: "Backend",
      items: ["Node.js", "Express.js", "NestJS","Python", "Django","Javascript"],
    },
    {
      title: "Databases",
      items: ["PostgreSQL", "MySQL", "MongoDB"],
    },
  ];

  return (
    <section className="section about" id="about">
      <div className="about-container">
        {/* LEFT: Narrative */}
        <div className="about-left">
          <p className="section-label">GET TO KNOW ME</p>

          <h2>
            About <span className="gradient-text">Me</span>
          </h2>

          <p className="about-description">
            I'm a passionate Full Stack Developer interested in building
            scalable and efficient web applications. I work with frontend
            technologies like React and Next.js and backend technologies
            like Node.js, Express.js and NestJS.
          </p>

          <p className="about-description">
            I also have experience working with PostgreSQL, MySQL and
            MongoDB databases — turning ideas into real-world solutions
            from the first line of code to deployment.
          </p>

          <div className="about-highlights">
            <span>✦ Scalable Architecture</span>
            <span>✦ Clean Code</span>
            <span>✦ User-First Design</span>
          </div>

          <a href="#contact" className="about-cta">
            Let's build something <span className="arrow">↗</span>
          </a>
        </div>

        {/* RIGHT: Stats + Tech */}
        <div className="about-right">
          <div className="about-stats">
            {stats.map((s) => (
              <div className="stat-card" key={s.label}>
                <span className="stat-value">{s.value}</span>
                <span className="stat-label">{s.label}</span>
              </div>
            ))}
          </div>

          <div className="tech-groups">
            {techGroups.map((group) => (
              <div className="tech-group" key={group.title}>
                <p className="tech-group-title">{group.title}</p>
                <div className="tech-pills">
                  {group.items.map((item) => (
                    <span key={item}>{item}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;