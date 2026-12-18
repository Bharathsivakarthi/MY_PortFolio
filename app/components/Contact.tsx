const contactLinks = [
  {
    label: "Email",
    value: "bharathsk2874@gmail.com",
    href: "https://mail.google.com/mail/?view=cm&fs=1&to=bharathsk2874@gmail.com",
    icon: "✉",
    accent: "#2dd4bf",
  },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/bharathsk4782",
href: "https://www.linkedin.com/in/bharath4782/",
    icon: "in",
    accent: "#38bdf8",
  },
  {
    label: "GitHub",
    value: "github.com/Bharathsivakarthi",
    href: "https://github.com/Bharathsivakarthi/",
    icon: "{}",
    accent: "#a78bfa",
  },
   {
    label: "Whatsapp",
    value: " whatsapp.com/bharathsk2874",
    href: "https://wa.me/918637408886",
    icon: "💬",
    accent: "#25d366",
  },
];

const Contact = () => {
  return (
    <section className="section contact" id="contact">
      <div className="contact-container">
        {/* LEFT: Narrative + CTA */}
        <div className="contact-left">
          <p className="section-label">LET'S CONNECT</p>

          <h2>
            Have a Project <br />
            in <span className="gradient-text">Mind?</span>
          </h2>

          <p className="contact-description">
            I'm interested in opportunities where I can learn, contribute
            and build meaningful applications. Whether it's a full-stack
            product, a collaboration, or just a conversation — my inbox
            is always open.
          </p>

          <div className="contact-availability">
            <span className="status-dot"></span>
            Available for freelance & full-time roles
          </div>

          <a href="https://mail.google.com/mail/?view=cm&fs=1&to=bharathsk2874@gmail.com" target="_blank" rel="noreferrer" className="contact-cta">
            Send Me an Email <span className="arrow">↗</span>
          </a>
        </div>

        {/* RIGHT: Contact channel cards */}
        <div className="contact-right">
          {contactLinks.map((link) => (
            <a
              className="contact-card"
              key={link.label}
              href={link.href}
              target={link.href.startsWith("mailto") ? undefined : "_blank"}
              rel="noreferrer"
              style={{ "--contact-accent": link.accent } as React.CSSProperties  & { "--contact-accent": string } }
            >
              <div className="contact-card-glow" aria-hidden="true"></div>

              <span className="contact-icon">{link.icon}</span>

              <div className="contact-card-body">
                <span className="contact-label">{link.label}</span>
                <span className="contact-value">{link.value}</span>
              </div>

              <span className="contact-arrow">↗</span>
            </a>
          ))}
        </div>
      </div>

      {/* Bottom strip */}
      <div className="contact-bottom">
        <span>© {new Date().getFullYear()} Bharath P</span>
        <span>Built with React · Designed with care</span>
      </div>
    </section>
  );
};

export default Contact;