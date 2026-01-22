// import CartItems from "./CartItems";
import waffleImg from "../images/image-waffle-desktop.jpg";
import cremeImg from "../images/img2-desk.jpg";
import macaronImg from "../images/image-macaron-desktop.jpg";
import tiramisuImg from "../images/image-tiramisu-desktop.jpg";
import baklavaImg from "../images/image-baklava-desktop.jpg";
import pieImg from "../images/image-panna-cotta-desktop.jpg";
import cakeImg from "../images/image-cake-desktop.jpg";
import brownieImg from "../images/image-brownie-desktop.jpg";
import pannaCottaImg from "../images/image-panna-cotta-desktop.jpg";
import type { CartItem, DessertItem } from "../types/cartt.types";
import CartItems from "./CartItems";


const desserts: DessertItem[] = [
  {
    id: 1,
    title: "Add to Cart",
    subtitle: "Waffle",
    description: "Waffle with Berries",
    price: "$6.50",
    image: waffleImg,
    category: "Waffle"
  },
  {
    id: 2,
    title: "Add to Cart",
    subtitle: "Crème Brûlée",
    description: "Vanilla Bean Crème Brûlée",
    price: "$7.00",
    image: cremeImg,
    category: "Crème Brûlée"
  },
  {
    id: 3,
    title: "Add to Cart",
    subtitle: "Macaron",
    description: "Macaron Mix of Five",
    price: "$8.00",
    image: macaronImg,
    category: "Macaron"
  },
  {
    id: 4,
    title: "Add to Cart",
    subtitle: "Tiramisu",
    description: "Classic Tiramisu",
    price: "$5.50",
    image: tiramisuImg,
    category: "Tiramisu"
  },
  {
    id: 5,
    title: "Add to Cart",
    subtitle: "Baklava",
    description: "Pistachio Baklava",
    price: "$4.00",
    image: baklavaImg,
    category: "Baklava"
  },
  {
    id: 6,
    title: "Add to Cart",
    subtitle: "Pie",
    description: "Lemon Meringue Pie",
    price: "$5.00",
    image: pieImg,
    category: "Pie"
  },
  {
    id: 7,
    title: "Add to Cart",
    subtitle: "Cake",
    description: "Red Velvet Cake",
    price: "$4.50",
    image: cakeImg,
    category: "Cake"
  },
  {
    id: 8,
    title: "Add to Cart",
    subtitle: "Brownie",
    description: "Salted Caramel Brownie",
    price: "$5.50",
    image: brownieImg,
    category: "Brownie"
  },
  {
    id: 9,
    title: "Add to Cart",
    subtitle: "Panna Cotta",
    description: "Vanilla Panna Cotta",
    price: "$6.50",
    image: pannaCottaImg,
    category: "Panna Cotta"
  }
];

interface DessertCartProps {
  cart: CartItem[];
  setCart: React.Dispatch<React.SetStateAction<CartItem[]>>;
}

const DessertCart: React.FC<DessertCartProps> = ({ cart, setCart }) => {
  const addToCart = (dessert: DessertItem) => {
    setCart((prevCart) => {
      const existingItem = prevCart.find((item) => item.id === dessert.id);
      
      if (existingItem) {
        return prevCart.map((item) =>
          item.id === dessert.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      
      return [...prevCart, { ...dessert, quantity: 1 }];
    });
  };

  return (
    <div className="w-[75%] pr-8">
      <h1 className="text-4xl font-bold mb-8">Desserts</h1>

      <div className="grid grid-cols-3 gap-6">
        <CartItems 
          desserts={desserts} 
          onAddToCart={addToCart}
          cart={cart}
        />
      </div>
    </div>
  );
};

export default DessertCart;