function Cart({ items }) {
  const total = items.reduce((sum, item) => sum + item.price, 0);

  return (
    <div style={styles.cart}>
      <h3>Your Cart</h3>
      {items.length === 0 ? (
        <p>No items in cart</p>
      ) : (
        <>
          <ul>
            {items.map((item, index) => (
              <li key={index}>
                {item.name} - ${item.price}
              </li>
            ))}
          </ul>
          <p><strong>Total:</strong> ${total}</p>
        </>
      )}
    </div>
  );
}

const styles = {
  cart: {
    marginTop: "20px",
    padding: "10px",
    borderTop: "2px solid #2c0151ff",
  },
};

export default Cart;
