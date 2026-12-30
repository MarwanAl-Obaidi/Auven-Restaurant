import { motion } from "framer-motion";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import "./hero.css";

function Hero() {
    return (
        <section className="hero" id="home">

            <div className="hero-overlay"></div>

            <motion.div
                className="hero-content"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1.2, ease: "easeOut" }}
            >
                <p className="hero-eyebrow">
                    A CONTEMPORARY NORDIC DINING EXPERIENCE
                </p>

                <h1 className="hero-title">
                    Nature,
                    <br />
                    <em>refined.</em>
                </h1>

                <p className="hero-description">
                    An exploration of seasonal ingredients,
                    modern European cuisine and the art of dining.
                </p>

                <div className="hero-actions">
                    <Link to="/menu" className="hero-primary-button">
                        DISCOVER OUR MENU
                        <ArrowUpRight size={16} />
                    </Link>

                    <Link to="/reservations" className="hero-secondary-button">
                        RESERVE YOUR TABLE
                    </Link>
                </div>
            </motion.div>

            <a href="#introduction" className="hero-scroll">
                SCROLL TO EXPLORE
                <ArrowDown size={15} />
            </a>

            <span className="hero-index">01 / 06</span>

        </section>
    );
}

export default Hero;
