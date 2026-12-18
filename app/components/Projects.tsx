const projects = [
  {
    title: "AI Resume Analyzer",
    description:
      "An AI-powered resume analysis tool that provides insights and recommendations for job seekers.",
    technologies: ["React.js", "TailwindCSS", "TypeScript", "Python", "Express.js", "Node.js", "MongoDB", ],
    accent: "#2dd4bf",
    featured: true,
  },
  {
    title: "Task Management System",
    description:
      "A task management application with authentication, task filtering, status updates and CRUD operations.",
    technologies: ["React.js", "NestJS", "MongoDB"],
    accent: "#38bdf8",
  },
  {
    title: "Employee Management System",
    description:
      "A comprehensive employee management solution with user roles, attendance tracking, and performance evaluations.",
    technologies: ["React.js", "Django","Python","Bootstrap", "PostgreSQL", "Prisma"],
    accent: "#a78bfa",
  },
];

const Projects = () => {
  return (
    <section className="section projects" id="projects">
      <div className="projects-header">
        <p className="section-label">MY RECENT WORK</p>
        <h2>
          Featured <span className="gradient-text">Projects</span>
        </h2>
        <p className="projects-subtitle">
          A selection of full-stack applications built end to end — from
          database design to polished, real-time interfaces.
        </p>
      </div>

      <div className="projects-grid">
        {projects.map((project, index) => (
          <article
            className={`project-card ${project.featured ? "is-featured" : ""}`}
            key={project.title}
            style={{ "--project-accent": project.accent } as React.CSSProperties  & { "--project-accent": string }}
          >
            <div className="project-glow" aria-hidden="true"></div>

            <div className="project-top">
              <span className="project-index">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className="project-arrow">↗</span>
            </div>

            <h3 className="project-title">{project.title}</h3>
            <p className="project-description">{project.description}</p>

            <div className="project-tech">
              {project.technologies.map((tech) => (
                <span className="tech-pill" key={tech}>
                  {tech}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

export default Projects;