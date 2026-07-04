import ProductList from "./components/ProductList";
import laptop from "./assets/laptop.jpg";
import mouse from "./assets/mouse.jpg";
import keyboard from "./assets/keyboard.jpg";
import headphones from "./assets/headphones.jpg";
import monitor from "./assets/monitor.jpg";
import { useState } from "react";
import { useEffect } from "react";
import Cart from "./components/Cart";
import Navbar from "./components/Navbar";
function App() {
   const [cart, setCart] = useState([]);
   const [cartCount, setCartCount] = useState(0);
  const [products] = useState([
  {
    id: 1,
    name: "Laptop",
    price: 55000,
    image: laptop,
  },
  {
    id: 2,
    name: "Mouse",
    price: 800,
    image: mouse,
  },
  {
    id: 3,
    name: "Keyboard",
    price: 1500,
    image: keyboard,
  },
  {
    id: 4,
    name: "Headphones",
    price: 2000,
    image: headphones,
  },
  {
    id: 5,
    name: "Monitor",
    price: 12000,
    image: monitor,
  },
]);
 const addToCart = (product) => {
    setCart([...cart, product]);
    setCartCount(cartCount + 1);
    console.log(product);
  console.log(cartCount + 1);
  };
  const removeFromCart = (product) => {
    const updatedCart = cart.filter((item) => item.id !== product.id);
    setCart(updatedCart);
    setCartCount(cartCount - 1);
  };
  const totalPrice = cart.reduce((total, item) => total + item.price, 0);
       useEffect(() => {
    console.log("Cart Updated!");
    console.log(`Items in Cart: ${cartCount}`);

    document.title = `Shopping Cart (${cartCount})`;
  }, [cartCount]);
  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <Navbar cartCount={cartCount} />
    <div className="flex gap-8">
      <div className="flex-1">
      <ProductList products={products} addToCart={addToCart} />
      </div>
      <div className="w-72">
      <Cart cart={cart} cartCount={cartCount} totalPrice={totalPrice} removeFromCart={removeFromCart} />
      </div>
    </div>
    <footer className="mt-8 text-center text-gray-600">
      <p>&copy; 2027 Shopping Cart. All rights reserved.</p>
    </footer>
  </div>
  );
}

export default App;
