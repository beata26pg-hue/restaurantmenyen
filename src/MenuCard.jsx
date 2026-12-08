export default function MenuCard({ dish }) {
    const { tittel, pris, ingredienser, kategori } = dish;
    return (
        <div className="card">
            <span className="cat-label">{kategori}</span>
            <h3>{tittel}</h3>
            <p className="dish-desc">{ingredienser}</p>
            <p className="price-label">{pris}</p>
        </div>
    );
}