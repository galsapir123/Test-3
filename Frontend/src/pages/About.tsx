const About = () => {
  return (
    <div className="page-content">
      <div className="page-header animate-in">
        <h1 className="page-title">About</h1>
        <p className="page-subtitle">
          Learn about the Meeting Management System and Gal Sapir
        </p>
      </div>

      <div className="about-grid">
        {/* System description */}
        <div className="about-card glass-card animate-in">
          <span className="about-icon">🏢</span>
          <h2 className="about-card-title">About the System</h2>
          <p className="about-text">
            MeetingGal is a full-stack web application designed to help development teams
            schedule and manage their meetings efficiently. It provides a centralised platform
            where teams can book meeting rooms, view upcoming and past sessions, and stay
            organised — all from a clean, modern interface.
          </p>
        </div>

        {/* Features */}
        <div className="about-card glass-card animate-in">
          <span className="about-icon">⚙️</span>
          <h2 className="about-card-title">Key Features</h2>
          <p className="about-text">
            • Browse meetings filtered by development team<br />
            • Add, edit, and delete meetings with full validation<br />
            • Visual status indicators — upcoming (orange) and past (green)<br />
            • Automatic meeting duration display<br />
            • Future-date enforcement on new meetings<br />
            • Start/end time consistency checks<br />
            • Fully responsive glassmorphism UI
          </p>
        </div>

        {/* Tech stack */}
        <div className="about-card glass-card animate-in">
          <span className="about-icon">🛠️</span>
          <h2 className="about-card-title">Tech Stack</h2>
          <p className="about-text">
            Built with modern technologies for performance, scalability, and developer
            experience:
          </p>
          <div className="tech-list">
            {[
              'React 18',
              'TypeScript',
              'Vite',
              'React Router v6',
              'Axios',
              'Node.js',
              'Express',
              'MySQL',
              'mysql2',
            ].map((t) => (
              <span key={t} className="tech-tag">
                {t}
              </span>
            ))}
          </div>
        </div>

        {/* Developer */}
        <div className="about-card glass-card animate-in">
          <span className="about-icon">👨‍💻</span>
          <h2 className="about-card-title">About Gal Sapir</h2>
          <p className="about-text">
            A passionate full-stack developer with a love for building clean, modern web
            applications. Experienced in crafting robust REST APIs with Node.js and Express,
            and beautiful, responsive frontends with React and TypeScript. This project was
            built as part of a hands-on full-stack course at John Bryce — Matrix group.
          </p>
        </div>
      </div>
    </div>
  );
};

export default About;
