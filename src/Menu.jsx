import MenuCard from "./MenuCard";

const categories = ["Forrett", "Hovedrett", "Dessert"];

export default function Menu({ dishes }) {
    return (
        <div className="menu">
            {categories.map((categori) => (
                <section key={categori}>
                    <div className="divider">
                        <span className="line"></span>
                        <h2><span>{categori}</span></h2>
                        <span className="line"></span>
                    </div>
                    <div className="grid">
                        {dishes
                            .filter((dish) => dish.kategori === categori)
                            .map((dish) => (
                                <MenuCard key={dish.id} dish={dish} />
                            ))}
                    </div>
                </section>
            ))}
        </div>
    );
}