import CartItems from "./CartItems"
import img from "../images/img2-desk.jpg"


const cart = [
  { id:1,title:"Add tp cart",subtitle:"waffle",description:"waffle with Berries",price:"$6.50",image:img},
    { id:1,title:"Add tp cart",subtitle:"waffle",description:"waffle with Berries",price:"$6.50",image:img},
     { id:1,title:"Add tp cart",subtitle:"waffle",description:"waffle with Berries",price:"$6.50",image:img},
   { id:1,title:"Add tp cart",subtitle:"waffle",description:"waffle with Berries",price:"$6.50",image:img},
     { id:1,title:"Add tp cart",subtitle:"waffle",description:"waffle with Berries",price:"$6.50",image:img},
       { id:1,title:"Add tp cart",subtitle:"waffle",description:"waffle with Berries",price:"$6.50",image:img},
         { id:1,title:"Add tp cart",subtitle:"waffle",description:"waffle with Berries",price:"$6.50",image:img},
           { id:1,title:"Add tp cart",subtitle:"waffle",description:"waffle with Berries",price:"$6.50",image:img},
             { id:1,title:"Add tp cart",subtitle:"waffle",description:"waffle with Berries",price:"$6.50",image:img},
]

const DessertCart = () => {
  return (
    <div className="w-[80%] bg-black text-white">
      <h1>desserts</h1>

      <div>
        <CartItems/>
      </div>
    </div>
  )
}

export default DessertCart
