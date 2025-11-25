function ItemDetail({ item }) {
  return (
    <div style={{ border: "1px solid #ccc", padding: 20, maxWidth: 400 }}>
      <img src={item.img} alt={item.title} width="100%" />
      <h2>{item.title}</h2>
      <p>Categoría: {item.category}</p>
      <p>Precio: ${item.price}</p>

      <button style={{ marginTop: 10 }}>Agregar al carrito</button>
    </div>
  );
}

export default ItemDetail;
