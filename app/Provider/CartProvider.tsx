"use client"

import { createContext, PropsWithChildren, useContext, useState } from "react"



type Item = Product & {quantity: number}

type CartContextValue = {
  items: Item[]
  totalItems: number;
  totalPrice: number;
  addItem: (product: Product) => void;
  removeItem: (productId: number) => void;
}
  
const CartContext = createContext<CartContextValue | null>(null)


export const CartProvider = ({ children }: PropsWithChildren) => {
  
  const [items, setItems]= useState<Item[]>([{}])

  const addItem= (product: Product)=> {

  }
  const removeItem=(productId:number)=> {

  }
  


const totalItems= items.reduce((count, item)=>
count+ item.quantity, 0)

const totalPrice= items.reduce((count, item)=> count+ item.quantity* item.price, 0)
  return <CartContext.Provider value={{items}}>{children}</CartContext.Provider>
}

export const useCart = () => {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error ("useCart must be used inside CartProvider")
  }

  return context
}
 
