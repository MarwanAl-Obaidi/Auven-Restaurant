import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import "./introduction.css";

function Introduction() {
    return (
        <section className="introduction" id="introduction">
            <div className="introduction-content">
                <p className="introduction-eyebrow">
                    THE AUVEN PHILOSOPHY
                </p>

                <h2 className="introduction-title">
                    A deeper connection
                    <br />
                    <em>to nature.</em>
                </h2>

                <p className="introduction-description">
                    At AUVEN, we believe exceptional dining begins with
                    respect for nature. Guided by the changing seasons,
                    we bring together carefully sourced ingredients,
                    contemporary European techniques and Nordic
                    simplicity to create something meaningful.
                </p>

                <p className="introduction-description">
                    Every detail has a purpose. Every plate tells a story.
                    An experience shaped by nature, refined through craft.
                </p>

                <Link to="/story" className="introduction-link">
                    DISCOVER OUR STORY
                    <ArrowUpRight size={16} />
                </Link>
            </div>

            <div className="introduction-image-wrapper">
                <img
                    src="https://reportergourmet.com/upload/multimedia/13-0200205-Venezia-Glam-DSF5541.jpg"
                    alt="Artfully presented seasonal fine dining dish"
                    className="introduction-image"
                />

                <span className="introduction-image-caption">
                    SEASONALITY. SIMPLICITY. CRAFT.
                </span>
            </div>
        </section>
    );
}

export default Introduction;
