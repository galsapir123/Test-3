import { NavLink, Link } from 'react-router-dom';

const navClass = ({ isActive }: { isActive: boolean }) =>
  `nav-link${isActive ? ' active' : ''}`;

const Navbar = () => {
  return (
    <nav className="navbar">
      <Link to="/" className="navbar-brand">
        📅 MeetingGal
      </Link>
      <ul className="nav-links">
        <li>
          <NavLink to="/" end className={navClass}>
            Home
          </NavLink>
        </li>
        <li>
          <NavLink to="/meetings" className={navClass}>
            Meetings
          </NavLink>
        </li>
        <li>
          <NavLink to="/add-meeting" className={navClass}>
            Add Meeting
          </NavLink>
        </li>
        <li>
          <NavLink to="/about" className={navClass}>
            About
          </NavLink>
        </li>
      </ul>
    </nav>
  );
};

export default Navbar;
