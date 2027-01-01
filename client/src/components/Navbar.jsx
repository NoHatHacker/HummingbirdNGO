
import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false);

    const closeMenu = () => setMenuOpen(false);

    return (
        <header className="navbar-header">

            <div className="container navbar-container">

                {/* Logo */}
                <Link to="/" className="navbar-logo">
                    <span className="logo-icon">
                        <img src="/logo.png" alt="Logo" />
                    </span>
                    <span className="logo-text">Hummingbird NGO</span>
                </Link>

                {/* Desktop Navigation */}
                <nav className="navbar-links desktop-nav">

                    <NavLink to="/" className={({ isActive }) =>
                        isActive ? "nav-link active" : "nav-link"
                    }>
                        Home
                    </NavLink>

                    <NavLink to="/about" className={({ isActive }) =>
                        isActive ? "nav-link active" : "nav-link"
                    }>
                        Our Impact
                    </NavLink>

                    <NavLink to="/events" className={({ isActive }) =>
                        isActive ? "nav-link active" : "nav-link"
                    }>
                        Active Projects
                    </NavLink>

                    <NavLink to="/team" className={({ isActive }) =>
                        isActive ? "nav-link active" : "nav-link"
                    }>
                        Volunteer
                    </NavLink>

                    <NavLink to="/contact" className={({ isActive }) =>
                        isActive ? "nav-link active" : "nav-link"
                    }>
                        Contact Us
                    </NavLink>

                </nav>

                {/* Existing Join and Donate Buttons */}
                <div className="navbar-actions">

                    <Link to="/join">
                        <button className="btn-join">Join</button>
                    </Link>

                    <Link to="/contact">
                        <button className="btn-donate">
                            Donate Now
                        </button>
                    </Link>

                </div>

                {/* Hamburger Button */}
                <button
                    className={`hamburger ${menuOpen ? "active" : ""}`}
                    onClick={() => setMenuOpen(!menuOpen)}
                    aria-label={menuOpen ? "Close menu" : "Open menu"}
                    aria-expanded={menuOpen}
                    aria-controls="mobile-navigation"
                >
                    <img src="/menus.png" alt="Menu" className="menu"></img>
                </button>

            </div>

            {/* Dark Background Overlay */}
            <div
                className={`mobile-nav-overlay ${menuOpen ? "show" : ""}`}
                onClick={closeMenu}
                aria-hidden="true"
            />

            {/* Mobile Sliding Navigation */}
            <nav
                id="mobile-navigation"
                className={`mobile-nav ${menuOpen ? "open" : ""}`}
                aria-hidden={!menuOpen}
                inert={!menuOpen}
            >

                <NavLink to="/" className={({ isActive }) =>
                    isActive ? "nav-link active" : "nav-link"
                } onClick={closeMenu}>
                    Home
                </NavLink>

                <NavLink to="/about" className={({ isActive }) =>
                    isActive ? "nav-link active" : "nav-link"
                } onClick={closeMenu}>
                    Our Impact
                </NavLink>

                <NavLink to="/events" className={({ isActive }) =>
                    isActive ? "nav-link active" : "nav-link"
                } onClick={closeMenu}>
                    Active Projects
                </NavLink>

                <NavLink to="/team" className={({ isActive }) =>
                    isActive ? "nav-link active" : "nav-link"
                } onClick={closeMenu}>
                    Volunteer
                </NavLink>

                <NavLink to="/contact" className={({ isActive }) =>
                    isActive ? "nav-link active" : "nav-link"
                } onClick={closeMenu}>
                    Contact Us
                </NavLink>

            </nav>

        </header>
    );
}

export default Navbar;

