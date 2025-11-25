import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getProducts, getProductsByCategory } from "../data/products";
import ItemList from "./ItemList";

function ItemListContainer({ greeting }) {
  const [items, setItems] = useState([]);
  const { categoryId } = useParams();

  useEffect(() => {
    if (categoryId) {
      getProductsByCategory(categoryId).then((res) => setItems(res));
    } else {
      getProducts().then((res) => setItems(res));
    }
  }, [categoryId]);

  return (
    <div style={{ padding: "20px" }}>
      <h2>{greeting}</h2>
      <ItemList items={items} />
    </div>
  );
}

export default ItemListContainer;
