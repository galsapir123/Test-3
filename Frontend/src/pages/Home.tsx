import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="page-content">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content animate-in">
          <span className="hero-badge">✨ Smart Meeting Management by Gal Sapir</span>
          <h1 className="hero-title">
            Organize Your Team Meetings with Ease
          </h1>
          <p className="hero-description">
            MeetingHub is a full-stack meeting management platform built for development teams.
            Effortlessly schedule meetings, manage rooms, track upcoming sessions, and keep your
            entire team aligned — all from one beautiful, intuitive interface.
          </p>
          <div className="hero-buttons">
            <Link to="/meetings" className="btn btn-primary">
              View Meetings →
            </Link>
            <Link to="/add-meeting" className="btn btn-secondary">
              + Schedule Meeting
            </Link>
          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-card glass-card">
            <svg
              className="hero-svg"
              viewBox="0 0 400 320"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              {/* Calendar base */}
              <rect x="50" y="55" width="300" height="240" rx="20"
                fill="rgba(124,58,237,0.08)" stroke="rgba(124,58,237,0.22)" strokeWidth="1.5" />
              {/* Header */}
              <rect x="50" y="55" width="300" height="64" rx="20"
                fill="rgba(124,58,237,0.22)" />
              <rect x="50" y="99" width="300" height="20"
                fill="rgba(124,58,237,0.22)" />
              {/* Pin handles */}
              <circle cx="120" cy="43" r="11" fill="rgba(13,11,30,0.9)"
                stroke="rgba(167,139,250,0.55)" strokeWidth="2" />
              <circle cx="120" cy="43" r="4" fill="rgba(167,139,250,0.85)" />
              <circle cx="280" cy="43" r="11" fill="rgba(13,11,30,0.9)"
                stroke="rgba(167,139,250,0.55)" strokeWidth="2" />
              <circle cx="280" cy="43" r="4" fill="rgba(167,139,250,0.85)" />
              {/* Month label */}
              <rect x="158" y="68" width="84" height="11" rx="5.5"
                fill="rgba(255,255,255,0.45)" />
              {/* Day headers */}
              <rect x="66" y="107" width="28" height="8" rx="4" fill="rgba(255,255,255,0.25)" />
              <rect x="110" y="107" width="28" height="8" rx="4" fill="rgba(255,255,255,0.25)" />
              <rect x="154" y="107" width="28" height="8" rx="4" fill="rgba(255,255,255,0.25)" />
              <rect x="198" y="107" width="28" height="8" rx="4" fill="rgba(255,255,255,0.25)" />
              <rect x="242" y="107" width="28" height="8" rx="4" fill="rgba(255,255,255,0.25)" />
              <rect x="286" y="107" width="28" height="8" rx="4" fill="rgba(255,255,255,0.25)" />
              {/* Grid lines */}
              <line x1="50" y1="140" x2="350" y2="140" stroke="rgba(255,255,255,0.06)" strokeWidth="1" />
              <line x1="50" y1="175" x2="350" y2="175" stroke="rgba(255,255,255,0.06)" strokeWidth="1" />
              <line x1="50" y1="210" x2="350" y2="210" stroke="rgba(255,255,255,0.06)" strokeWidth="1" />
              <line x1="50" y1="245" x2="350" y2="245" stroke="rgba(255,255,255,0.06)" strokeWidth="1" />
              <line x1="106" y1="120" x2="106" y2="295" stroke="rgba(255,255,255,0.06)" strokeWidth="1" />
              <line x1="150" y1="120" x2="150" y2="295" stroke="rgba(255,255,255,0.06)" strokeWidth="1" />
              <line x1="194" y1="120" x2="194" y2="295" stroke="rgba(255,255,255,0.06)" strokeWidth="1" />
              <line x1="238" y1="120" x2="238" y2="295" stroke="rgba(255,255,255,0.06)" strokeWidth="1" />
              <line x1="282" y1="120" x2="282" y2="295" stroke="rgba(255,255,255,0.06)" strokeWidth="1" />
              {/* Meeting blocks — row 1 */}
              <rect x="60" y="124" width="80" height="18" rx="6"
                fill="rgba(251,146,60,0.45)" stroke="rgba(251,146,60,0.65)" strokeWidth="1" />
              <rect x="158" y="124" width="120" height="18" rx="6"
                fill="rgba(124,58,237,0.45)" stroke="rgba(167,139,250,0.5)" strokeWidth="1" />
              {/* Meeting blocks — row 2 */}
              <rect x="60" y="159" width="176" height="18" rx="6"
                fill="rgba(34,197,94,0.38)" stroke="rgba(74,222,128,0.5)" strokeWidth="1" />
              <rect x="246" y="159" width="90" height="18" rx="6"
                fill="rgba(6,182,212,0.38)" stroke="rgba(103,232,249,0.5)" strokeWidth="1" />
              {/* Meeting blocks — row 3 */}
              <rect x="112" y="194" width="80" height="18" rx="6"
                fill="rgba(251,146,60,0.38)" stroke="rgba(251,146,60,0.55)" strokeWidth="1" />
              <rect x="202" y="194" width="134" height="18" rx="6"
                fill="rgba(124,58,237,0.38)" stroke="rgba(167,139,250,0.4)" strokeWidth="1" />
              {/* Meeting blocks — row 4 */}
              <rect x="60" y="229" width="130" height="18" rx="6"
                fill="rgba(6,182,212,0.32)" stroke="rgba(103,232,249,0.42)" strokeWidth="1" />
              <rect x="202" y="229" width="80" height="18" rx="6"
                fill="rgba(34,197,94,0.32)" stroke="rgba(74,222,128,0.42)" strokeWidth="1" />
              {/* Today circle */}
              <circle cx="178" cy="272" r="13" fill="rgba(124,58,237,0.35)"
                stroke="rgba(167,139,250,0.6)" strokeWidth="1.5" />
              <rect x="169" y="267" width="18" height="10" rx="3" fill="rgba(255,255,255,0.35)" />
            </svg>
          </div>
        </div>
      </section>

      {/* Stats Row */}
      <div className="stats-row">
        <div className="stat-card glass-card animate-in">
          <span className="stat-emoji">📅</span>
          <div className="stat-title">Schedule</div>
          <div className="stat-desc">Create & manage meetings</div>
        </div>
        <div className="stat-card glass-card animate-in">
          <span className="stat-emoji">👥</span>
          <div className="stat-title">Sapir Teams</div>
          <div className="stat-desc">Organised by Gal Sapir</div>
        </div>
        <div className="stat-card glass-card animate-in">
          <span className="stat-emoji">⚡</span>
          <div className="stat-title">Track</div>
          <div className="stat-desc">Past & upcoming at a glance</div>
        </div>
      </div>
    </div>
  );
};

export default Home;
