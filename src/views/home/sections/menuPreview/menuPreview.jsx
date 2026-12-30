import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import "./menuPreview.css";

const dishes = [
    {
        number: "01",
        name: "Scallop",
        description: "Cauliflower · Brown butter · Sea buckthorn",
        image: "https://images.unsplash.com/photo-1559737558-2f5a35f4523b?auto=format&fit=crop&w=900&q=85",
    },
    {
        number: "02",
        name: "Forest & Earth",
        description: "Wild mushrooms · Celeriac · Herbs",
        image: "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=900&q=85",
    },
    {
        number: "03",
        name: "The Sweet Ending",
        description: "Seasonal fruit · Vanilla · Dark chocolate",
        image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=900&q=85",
    },
];

function MenuPreview() {
    return (
        <section className="menu-preview">
            <div className="menu-preview-header">
                <div>
                    <p className="menu-preview-eyebrow">
                        A TASTE OF AUVEN
                    </p>

                    <h2 className="menu-preview-title">
                        Crafted by nature.
                        <br />
                        <em>Refined by us.</em>
                    </h2>
                </div>

                <p className="menu-preview-intro">
                    A seasonal expression of modern European cuisine,
                    where thoughtful ingredients meet creativity and craft.
                </p>
            </div>

            <div className="menu-preview-grid">
                {dishes.map((dish) => (
                    <article className="menu-dish" key={dish.number}>
                        <div className="menu-dish-image-wrapper">
                            <img
                                src={dish.image}
                                alt={dish.name}
                                className="menu-dish-image"
                            />

                            <span className="menu-dish-number">
                                {dish.number}
                            </span>
                        </div>

                        <h3 className="menu-dish-name">
                            {dish.name}
                        </h3>

                        <p className="menu-dish-description">
                            {dish.description}
                        </p>
                    </article>
                ))}
            </div>

            <div className="menu-preview-footer">
                <p>
                    Our menu evolves with the seasons and the ingredients
                    available to us.
                </p>

                <Link to="/menu" className="menu-preview-link">
                    EXPLORE THE MENU
                    <ArrowUpRight size={16} />
                </Link>
            </div>
        </section>
    );
}

export default MenuPreview;
