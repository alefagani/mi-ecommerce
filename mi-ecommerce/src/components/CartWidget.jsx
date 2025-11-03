import { FaShoppingCart } from "react-icons/fa";

function CartWidget() {
  const itemCount = 3; // número fijo por ahora
  return (
    <div style={styles.cart}>
      <FaShoppingCart size={24} />
      <span style={styles.count}>{itemCount}</span>
    </div>
  );
}

const styles = {
  cart: {
    display: "flex",
    alignItems: "center",
    gap: "8px",
  },
  count: {
    backgroundColor: "red",
    color: "white",
    borderRadius: "50%",
    padding: "4px 8px",
    fontSize: "14px",
  },
};

export default CartWidget;
