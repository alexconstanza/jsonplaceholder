import { NavLink } from 'react-router-dom';

function Navbar() {
  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <NavLink to="/" className="brand">
          <span className="brand-badge">JP</span>
          <span>JSONPlaceholder App</span>
        </NavLink>

        <nav className="nav-links" aria-label="Navegación principal">
          <NavLink
            to="/"
            end
            className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
          >
            Inicio
          </NavLink>
          <NavLink
            to="/usuarios"
            className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
          >
            Usuarios
          </NavLink>
          <NavLink
            to="/publicaciones"
            className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
          >
            Publicaciones
          </NavLink>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
