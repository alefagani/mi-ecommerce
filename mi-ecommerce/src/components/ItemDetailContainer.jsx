import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getProductById } from "../data/products";
import ItemDetail from "./ItemDetail";

function ItemDetailContainer() {
  const [item, setItem] = useState(null);
  const { itemId } = useParams();

  useEffect(() => {
    getProductById(itemId).then((res) => setItem(res));
  }, [itemId]);

  if (!item) return <h2>Cargando producto...</h2>;

  return (
    <div style={{ padding: "20px" }}>
      <ItemDetail item={item} />
    </div>
  );
}

export default ItemDetailContainer;
