import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import "./galleryPreview.css";

function GalleryPreview() {
    return (
        <section className="gallery-preview">
            <div className="gallery-preview-header">
                <div>
                    <p className="gallery-preview-eyebrow">
                        A GLIMPSE INTO AUVEN
                    </p>

                    <h2 className="gallery-preview-title">
                        Moments worth
                        <br />
                        <em>savouring.</em>
                    </h2>
                </div>

                <p className="gallery-preview-intro">
                    Discover the details, atmosphere and artistry
                    that shape the AUVEN experience.
                </p>
            </div>

            <div className="gallery-preview-grid">
                <div className="gallery-preview-item gallery-preview-large">
                    <img
                        src="https://images.pexels.com/photos/8112945/pexels-photo-8112945.jpeg?auto=compress&cs=tinysrgb&w=1200"
                        alt="Fine dining food presentation"
                    />
                </div>

                <div className="gallery-preview-item">
                    <img
                        src="https://images.pexels.com/photos/4997894/pexels-photo-4997894.jpeg?auto=compress&cs=tinysrgb&w=900"
                        alt="Elegant restaurant interior"
                    />
                </div>

                <div className="gallery-preview-item">
                    <img
                        src="https://images.pexels.com/photos/28059305/pexels-photo-28059305.jpeg?auto=compress&cs=tinysrgb&w=900"
                        alt="Elegant restaurant table setting"
                    />
                </div>
            </div>

            <div className="gallery-preview-footer">
                <p>Every detail tells a story.</p>

                <Link to="/gallery" className="gallery-preview-link">
                    VIEW THE GALLERY
                    <ArrowUpRight size={16} />
                </Link>
            </div>
        </section>
    );
}

export default GalleryPreview;