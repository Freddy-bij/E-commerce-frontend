
import { ShoppingCart } from "lucide-react";
import type { CartItem, DessertItem } from "../types/cartt.types";


interface CartItemsProps {
  desserts: DessertItem[];
  onAddToCart: (dessert: DessertItem) => void;
  cart: CartItem[];
}

const CartItems: React.FC<CartItemsProps> = ({ desserts, onAddToCart, cart }) => {
  const isInCart = (id: number) => {
    return cart.some((item) => item.id === id);
  };

  return (
    <>
      {desserts.map((dessert) => (
        <div key={dessert.id} >
          {/* Image Container */}
          <div className="relative">
            <img
              src={dessert.image}
              alt={dessert.description}
              className={`w-full h-48 object-cover rounded-lg ${
                isInCart(dessert.id) ? "border-2 border-red-500" : ""
              }`}
            />
            
            {/* Add to Cart Button */}
            <button
              onClick={() => onAddToCart(dessert)}
              className={`absolute -bottom-5 left-1/2 transform -translate-x-1/2 
                flex items-center justify-center py-2 gap-2 w-40  rounded-full font-semibold
                transition-all duration-200 ${
                  isInCart(dessert.id)
                    ? "bg-red-500 text-white border-2 border-red-500"
                    : "bg-white text-gray-800 border-2 border-gray-300 hover:border-red-500 hover:text-red-500"
                }`}
            >
              <ShoppingCart size={18} />
              {isInCart(dessert.id) ? "Added" : "Add to Cart"}
            </button>
          </div>

          {/* Product Info */}
          <div className="pt-8 pb-4">
            <p className="text-sm text-gray-500 mb-1">{dessert.category}</p>
            <h3 className="font-semibold text-gray-900 mb-1">
              {dessert.description}
            </h3>
            <p className="text-red-500 font-bold text-lg">{dessert.price}</p>
          </div>
        </div>
      ))}
    </>
  );
};

export default CartItems;