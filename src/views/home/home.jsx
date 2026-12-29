import "./home.css";
import Hero from "./sections/hero/hero.jsx";
import Introduction from "./sections/introduction/introduction.jsx";
import MenuPreview from "./sections/menuPreview/menuPreview.jsx";

function Home() {
    return (
        <main>
            <Hero />
            <Introduction />
            <MenuPreview />
        </main>
    );
}

export default Home;