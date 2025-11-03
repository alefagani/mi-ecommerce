import CartWidget from "./CartWidget";

function Navbar() {
  return (
    <nav style={styles.nav}>
      <h1 style={styles.logo}>Mi E-commerce</h1>
      <ul style={styles.links}>
        <li>Indumentaria</li>
        <li>Electrónica</li>
        <li>Hogar</li>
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
  logo: {
    margin: 0,
  },
  links: {
    listStyle: "none",
    display: "flex",
    gap: "20px",
    margin: 0,
  },
};

export default Navbar;
