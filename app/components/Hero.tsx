import ResumeDownloadButton from "./ResumeDownload";

const Hero = () => {
  return (
    <section className="hero" id="home">
      <div className="hero-bg-grid" aria-hidden="true"></div>

      <div className="hero-container">
        {/* LEFT: Identity + Headline */}
        <div className="hero-left">
          <div className="availability">
            <span className="status-dot"></span>
            Open to Internships & Entry-Level Roles
          </div>

          <p className="hero-eyebrow">HELLO, I'M BHARATH P</p>

          <h1>
            Aspiring Full Stack
            <br />
            <span className="gradient-text">Developer</span>
            <span className="accent-dot">.</span>
          </h1>

          <h2>
            Recent graduate, <span>job-ready</span>
            <br />
            and eager to build real products.
          </h2>

          <p className="hero-description">
            I'm a fresher Full Stack Developer with hands-on project
            experience in React, Next.js, Node.js, NestJS and databases.
            I've built and shipped full-stack applications end to end —
            and I'm now looking for a team where I can learn fast,
            contribute from day one, and grow into a strong engineer.
          </p>

          <div className="hero-buttons">
            <a href="#projects" className="primary-button">
              View My Projects <span className="arrow">↗</span>
            </a>

            {/* Resume download — styled to match .secondary-button */}
            <ResumeDownloadButton
              fileUrl="/assets/Bharath_Resume.pdf"
              fileName="Bharath_Resume.pdf"
              heroVariant
            />

            <a href="#contact" className="secondary-button">
              Hire Me
            </a>
          </div>

          <div className="hero-socials">
            <a href="https://github.com/Bharathsivakarthi/" target="_blank" rel="noreferrer">
              GitHub <span className="arrow">↗</span>
            </a>
            <a href="https://linkedin.com/in/bharath4782" target="_blank" rel="noreferrer">
              LinkedIn <span className="arrow">↗</span>
            </a>
            <a href="mailto:your-email@example.com">
              Email <span className="arrow">↗</span>
            </a>
          </div>
        </div>

        {/* RIGHT: Floating Profile Card */}
        <div className="hero-right">
          <div className="hero-card">
            <div className="card-glow" aria-hidden="true"></div>

            <div className="card-top">
              <span className="card-label">FRESHER PROFILE</span>
              <span className="card-spark">✦</span>
            </div>

            <div className="profile-icon">B</div>

            <h3>Bharath P</h3>
            <p className="card-role">Fresher Full Stack Developer</p>

            <div className="tech-stack">
              <span>React</span>
              <span>Next.js</span>
              <span>Node.js</span>
              <span>NestJS</span>
              <span>PostgreSQL</span>
              <span>MongoDB</span>
            </div>

            <div className="card-bottom">
              <span>📍 Based in India</span>
              <span className="open-badge">● Open to Work</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;