import { useState } from "react";
import Header from "./components/Header"
import ProductCard from "./components/ProductCard";
import Cart from "./components/Cart";
import "./App.css";

const products = [
  {
    id: 1,
    name: "Wireless Headphones",
    price: 50,
    image: "/public/Wireless Bluetooth Headphones.jpeg",
  },
  {
    id: 2,
    name: "Smart Watch",
    price: 75,
    image: "/public/smart watch .jpeg",
  },
  {
    id: 3,
    name: "Bluetooth Speaker",
    price: 40,
    image: "/public/Bluetooth speakers.jpeg",
  },
  {
    id: 4,
    name: "Laptop Stand",
    price: 30,
    image: "/public/Laptop Stand.jpeg",
  },
  {
    id: 5,
    name: "Mechanical Keyboard",
    price: 90,
    image: "/public/Mechanical Keyboard.jpeg",
  },
];


function App() {
  const [cart, setCart] = useState([]);
  const [search, setSearch] = useState("");


  const addToCart = (product) => {
    setCart([...cart, product]);
  };

  return (
    <div className="App">
      <Header cartCount={cart.length} />
      <input
          type="text"
          placeholder="Search products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="search-bar"
      />

      <div className="product-list">
        {products
          .filter((p) => p.name.toLowerCase().includes(search.toLowerCase()))
          .map((p) => (
         <ProductCard key={p.id} product={p} addToCart={addToCart} />
        ))}

      </div>
      <Cart items={cart} />
    </div>
  );
}

export default App;
