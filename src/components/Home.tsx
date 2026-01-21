import CartOrder from "./cartOrder"
import DessertCart from "./DessertCart"


const Home = () => {
  return (
    <div className="w-[90%] mx-auto py-7 flex">
      <DessertCart/>
      <CartOrder/>
    </div>
  )
}

export default Home
