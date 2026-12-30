import "./home.css";
import Hero from "./sections/hero/hero.jsx";
import Introduction from "./sections/introduction/introduction.jsx";
import MenuPreview from "./sections/menuPreview/menuPreview.jsx";
import GalleryPreview from "./sections/galleryPreview/galleryPreview.jsx";

function Home() {
    return (
        <main>
            <Hero />
            <Introduction />
            <MenuPreview />
            <GalleryPreview />
        </main>
    );
}

export default Home;