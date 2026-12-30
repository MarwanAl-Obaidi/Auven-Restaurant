import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import "./footer.css";

function Footer() {
    return (
        <footer className="footer">
            <div className="footer-main">
                <div className="footer-brand">
                    <Link to="/" className="footer-logo">
                        AUVEN<span>.</span>
                    </Link>

                    <p className="footer-tagline">
                        Nature, refined.
                    </p>

                    <p className="footer-description">
                        An intimate dining experience inspired by
                        nature, shaped by the seasons and refined
                        through thoughtful craft.
                    </p>
                </div>

                <div className="footer-column">
                    <h3>EXPLORE</h3>

                    <Link to="/">Home</Link>
                    <Link to="/story">Our Story</Link>
                    <Link to="/menu">Menu</Link>
                    <Link to="/experience">Experience</Link>
                    <Link to="/gallery">Gallery</Link>
                    <Link to="/reservations">Reservations</Link>
                </div>

                <div className="footer-column">
                    <h3>VISIT US</h3>

                    <p>Opening Hours</p>
                    <p>Tuesday - Saturday</p>
                    <p>17:00 - 23:00</p>
                    <p className="footer-note">
                        Closed Sunday & Monday
                    </p>
                </div>

                <div className="footer-column">
                    <h3>GET IN TOUCH</h3>

                    <Link to="/reservations">
                        Make a reservation
                        <ArrowUpRight size={14} />
                    </Link>

                    <a href="mailto:service@auven.com">
                        service@auven.com
                    </a>
                </div>
            </div>

            <div className="footer-bottom">
                <p>© {new Date().getFullYear()} AUVEN. All rights reserved.</p>

                <p>DESIGNED WITH INTENTION.</p>

                <Link to="/privacy">Privacy Policy</Link>
            </div>
        </footer>
    );
}

export default Footer;