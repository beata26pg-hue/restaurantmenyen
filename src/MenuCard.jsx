export default function MenuCard({ dish }) {
    const { tittel, pris, ingredienser, kategori } = dish;
    return (
        <div className="card">
            <h3>{tittel}</h3>
            <p>{pris}</p>
            <p>{ingredienser}</p>
            <p>{kategori}</p>
        </div>
    );
}