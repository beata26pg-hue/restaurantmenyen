import MenuCard from "./MenuCard";

export default function Menu({ dishes }) {
    return (
        <div className="menu">
            {dishes.map((dish) => (
                <MenuCard key={dish.id} dish={dish} />
            ))}
        </div>
    );
}