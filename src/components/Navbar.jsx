// src/components/Navbar.jsx
import { Link, NavLink } from "react-router-dom";
import "../CSS/Navbar.css";

function Navbar() {
return (
    <nav className="navbar">
    <div className="navbar-container">
        <Link to="/" className="navbar-logo">
        <img
            src="https://upload.wikimedia.org/wikipedia/commons/thumb/9/98/The_Simpsons_yellow_logo.svg/1200px-The_Simpsons_yellow_logo.svg.png"
            alt="The Simpsons Logo"
        />
        </Link>

        <div className="navbar-links">
        <NavLink to="/" className={({ isActive }) => isActive ? "active" : ""}>
            Inicio
        </NavLink>
        <NavLink to="/personajes" className={({ isActive }) => isActive ? "active" : ""}>
            Personajes
        </NavLink>
        <NavLink to="/lugares" className={({ isActive }) => isActive ? "active" : ""}>
            Lugares
        </NavLink>
        <NavLink to="/episodios" className={({ isActive }) => isActive ? "active" : ""}>
            Episodios
        </NavLink>
        </div>
    </div>
    </nav>
);
}

export default Navbar;
