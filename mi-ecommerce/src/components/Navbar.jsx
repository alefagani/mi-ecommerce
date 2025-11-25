import { Link } from "react-router-dom";
import CartWidget from "./CartWidget";

function Navbar() {
  return (
    <nav style={styles.nav}>
      <Link to="/" style={{ color: "white", textDecoration: "none" }}>
        <h1 style={styles.logo}>Mi E-commerce</h1>
      </Link>

      <ul style={styles.links}>
        <li>
          <Link to="/category/ropa">Ropa</Link>
        </li>
        <li>
          <Link to="/category/calzado">Calzado</Link>
        </li>
      </ul>

      <CartWidget />
    </nav>
  );
}

const styles = {
  nav: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "#222",
    color: "white",
    padding: "10px 30px",
  },
  links: {
    listStyle: "none",
    display: "flex",
    gap: "20px",
  },
};

export default Navbar;
