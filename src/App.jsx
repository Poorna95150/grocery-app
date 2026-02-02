import { useState, useEffect } from "react";
import ProductList from "./components/ProductList";
import Cart from "./components/Cart";
import Admin from "./pages/Admin";
import { Routes, Route } from "react-router-dom";
import Login from "./pages/Login";



<Routes>
  <Route path="/login" element={<Login />} />
  <Route path="/admin" element={<Admin />} />
</Routes>






function App() {
  const [cart, setCart] = useState(() => {
  const savedCart = localStorage.getItem("cart");
  return savedCart ? JSON.parse(savedCart) : [];
});

useEffect(() => {
  localStorage.setItem("cart", JSON.stringify(cart));
}, [cart]);


  const addToCart = (product) => {
    const exists = cart.find(item => item.id === product.id);

    if (exists) {
      setCart(
        cart.map(item =>
          item.id === product.id
            ? { ...item, quantity: (item.quantity || 1) + 1 }
            : item
        )
      );
    } else {
      setCart([...cart, { ...product, quantity: 1 }]);
    }
  };

  const removeFromCart = (id) => {
    setCart(cart.filter(item => item.id !== id));
  };

  const increaseQty = (id) => {
    setCart(
      cart.map(item =>
        item.id === id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    );
  };

  const decreaseQty = (id) => {
    setCart(
      cart.map(item =>
        item.id === id && item.quantity > 1
          ? { ...item, quantity: item.quantity - 1 }
          : item
      )
    );
  };

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

 return (
  <Routes>
    <Route
      path="/"
      element={
        <div>
          <h1>Grocery App 🛒</h1>

          <ProductList addToCart={addToCart} />

          <Cart
            cart={cart}
            increaseQty={increaseQty}
            decreaseQty={decreaseQty}
            removeFromCart={removeFromCart}
            total={total}
          />
        </div>
      }
    />

    {/* 👇 THIS ROUTE WAS MISSING */}
    <Route path="/login" element={<Login />} />

    <Route path="/admin" element={<Admin />} />
  </Routes>
);


}

export default App;
