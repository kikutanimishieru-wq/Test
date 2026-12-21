import Image from "next/image";
import { Shop } from "./_compenent/Shop";
import { Cart } from "./_compenent/Cart";
import {CartProvider} from "@/app/Provider/CartProvider"

export default function Home() {
  return (
    <CartProvider>
      <div>
            <Shop></Shop>
        <div className="mt-5">
            <Cart></Cart>
        </div>

      </div>
   
    </CartProvider>
  )
}
