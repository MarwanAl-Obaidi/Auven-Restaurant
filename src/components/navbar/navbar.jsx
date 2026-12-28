import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, Menu, X } from "lucide-react";
import "./navbar.css";

function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false);

    const closeMenu = () => setMenuOpen(false);

    return (
        <header className="navbar">
            <Link to="/" className="navbar-logo" onClick={closeMenu}>
                AUVEN<span>.</span>
            </Link>

            <nav className={`navbar-links ${menuOpen ? "active" : ""}`}>
                <Link to="/" onClick={closeMenu}>HOME</Link>
                <Link to="/story" onClick={closeMenu}>OUR STORY</Link>
                <Link to="/menu" onClick={closeMenu}>MENU</Link>
                <Link to="/experience" onClick={closeMenu}>EXPERIENCE</Link>
                <Link to="/gallery" onClick={closeMenu}>GALLERY</Link>

                <Link
                    to="/reservations"
                    className="mobile-reserve"
                    onClick={closeMenu}
                >
                    RESERVE A TABLE
                    <ArrowUpRight size={15} />
                </Link>
            </nav>

            <Link to="/reservations" className="navbar-reserve">
                RESERVE A TABLE
                <ArrowUpRight size={15} />
            </Link>

            <button
                className="navbar-toggle"
                onClick={() => setMenuOpen(!menuOpen)}
                aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
                aria-expanded={menuOpen}
            >
                {menuOpen ? <X size={25} /> : <Menu size={25} />}
            </button>
        </header>
    );
}

export default Navbar;
