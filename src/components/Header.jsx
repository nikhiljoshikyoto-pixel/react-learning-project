import { NavLink, Link } from 'react-router-dom';
import './Header.css';

function Header() {
  return (
    <header className="header">
      <div className="container header-inner">

        <Link to="/" className="logo">
          Brand<span>.</span>
        </Link>

        <nav className="nav-menu">
          <NavLink to="/" end>Home</NavLink>
          <NavLink to="/about">About</NavLink>
          <NavLink to="/services">Services</NavLink>
          <NavLink to="/contact">Contact</NavLink>
        </nav>

        <Link to="/contact" className="header-btn">
          Let's Talk
        </Link>

      </div>
    </header>
  );
}

export default Header;
