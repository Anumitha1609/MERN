import { useEffect, useState } from "react";
import NavbarList from "./components/NavbarList";
import ProductList from "./components/ProductList";
import Cart from "./components/Cart";
import "./App.css";

function App() {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/products")
      .then(res => res.json())
      .then(data => setProducts(data))
      .catch(err => console.log(err));
  }, []);

  const addToCart = (product) => {
    setCart([...cart, product]);
  };

  return (
    <>
      <NavbarList cartCount={cart.length} />
      <div className="container">
        <ProductList products={products} addToCart={addToCart} />
        <Cart cart={cart} />
      </div>
    </>
  );
}

export default App;
