import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import "./reservationsCta.css";

function ReservationsCta() {
    return (
        <section className="reservations-cta">
            <div className="reservations-cta-overlay"></div>

            <div className="reservations-cta-content">
                <p className="reservations-cta-eyebrow">
                    YOUR TABLE AWAITS
                </p>

                <h2 className="reservations-cta-title">
                    An evening
                    <br />
                    <em>worth remembering.</em>
                </h2>

                <p className="reservations-cta-description">
                    Join us for a dining experience shaped by nature,
                    creativity and thoughtful hospitality.
                </p>

                <Link
                    to="/reservations"
                    className="reservations-cta-button"
                >
                    RESERVE YOUR TABLE
                    <ArrowUpRight size={17} />
                </Link>
            </div>
        </section>
    );
}

export default ReservationsCta;
