function Header({ cartCount }) {
  return (
    <header style={styles.header}>
      <h2>🛒 Product Shop</h2>
      <p>Cart: {cartCount} items</p>
    </header>
  );
}

const styles = {
  header: {
    background: "#390148ff",
    color: "#fff",
    padding: "10px 20px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },
};

export default Header;
