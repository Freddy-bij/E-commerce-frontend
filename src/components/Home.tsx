import { useState } from "react";

import type { CartItem } from "../types/cartt.types";
import DessertCart from "./DessertCart";
import OrderCart from "./OrderCart";




const Home = () => {
  const [cart, setCart] = useState<CartItem[]>([]);

  const removeFromCart = (id: number) => {
    setCart((prevCart) => prevCart.filter((item) => item.id !== id));
  };

  const updateQuantity = (id: number, quantity: number) => {
    if (quantity === 0) {
      removeFromCart(id);
      return;
    }
    
    setCart((prevCart) =>
      prevCart.map((item) =>
        item.id === id ? { ...item, quantity } : item
      )
    );
  };

  return (
    <div className="w-[90%] max-w-7xl mx-auto py-12 flex gap-8">
      <DessertCart cart={cart} setCart={setCart} />
      <OrderCart
        cart={cart} 
        onRemoveItem={removeFromCart}
        onUpdateQuantity={updateQuantity}
      />
    </div>
  );
};

export default Home;