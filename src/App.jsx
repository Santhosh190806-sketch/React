import React, { useState } from "react";
import "./App.css";

const productsData = [
  { id: 1, name: "Laptop", price: 50000 },
  { id: 2, name: "Smartphone", price: 20000 },
  { id: 3, name: "Headphones", price: 3000 },
  { id: 4, name: "Smartwatch", price: 7000 },
];

export default function App() {
  const [cart, setCart] = useState([]);

  const addToCart = (product) => {
    const exists = cart.find((item) => item.id === product.id);
    if (exists) {
      setCart(
        cart.map((item) =>
          item.id === product.id
            ? { ...item, qty: item.qty + 1 }
            : item
        )
      );
    } else {
      setCart([...cart, { ...product, qty: 1 }]);
    }
  };

  const removeFromCart = (id) => {
    setCart(cart.filter((item) => item.id !== id));
  };

  const updateQty = (id, qty) => {
    if (qty <= 0) return removeFromCart(id);
    setCart(
      cart.map((item) =>
        item.id === id ? { ...item, qty } : item
      )
    );
  };

  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  return (
    <div className="shop">
      <h1>Mini E-Commerce Cart System</h1>

      <div className="products">
        <h2>Products</h2>
        <ul>
          {productsData.map((p) => (
            <li key={p.id}>
              <span>{p.name} - ₹{p.price}</span>
              <button onClick={() => addToCart(p)}>Add to Cart</button>
            </li>
          ))}
        </ul>
      </div>

      <div className="cart">
        <h2>Cart</h2>
        {cart.length === 0 ? (
          <p>No items in cart</p>
        ) : (
          <ul>
            {cart.map((item) => (
              <li key={item.id}>
                <span>
                  {item.name} (₹{item.price}) × {item.qty}
                </span>
                <div className="actions">
                  <button onClick={() => updateQty(item.id, item.qty - 1)}>-</button>
                  <button onClick={() => updateQty(item.id, item.qty + 1)}>+</button>
                  <button className="remove" onClick={() => removeFromCart(item.id)}>Remove</button>
                </div>
              </li>
            ))}
          </ul>
        )}
        <h3>Total: ₹{total}</h3>
      </div>
    </div>
  );
}
