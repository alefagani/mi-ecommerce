import { Link } from "react-router-dom";

function ItemCard({ item }) {
  return (
    <div style={{ border: "1px solid #ccc", padding: 20, width: 200 }}>
      <img src={item.img} alt={item.title} width="100%" />
      <h3>{item.title}</h3>
      <p>Precio: ${item.price}</p>

      <Link to={`/item/${item.id}`}>
        <button>Ver detalle</button>
      </Link>
    </div>
  );
}

export default ItemCard;
