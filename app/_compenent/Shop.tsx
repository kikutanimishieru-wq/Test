"use client"
import React from 'react'
import { useCart } from '../Provider/CartProvider'

export const Shop = () => {

    const { items } = useCart() as { items: unknown }
    console.log(items)

  return (
      <div>
          <p className='mb-6 font-serif text-3xl'>Shop</p>
        
          <div className='flex justify-between mb-5'>
              <div>
                <p>Everyday tote </p>
                <p>24$</p>
              </div>

              <button>Add</button>
          

        </div>
         
      
          
         <div className='flex justify-between mb-5'>
                <div>
             <p>Sunday mug </p>
             <p>$18</p>
                </div>

              <button>Add</button>
          </div>
          
                
         <div className='flex justify-between mb-5'>
                <div>
                <p>Field notes  </p>
                <p>$12</p>
                </div>

              <button>Add</button>
          
       
          </div>


              <div className='flex justify-between'>
                <div>
                    <p>Trail bottle</p>
                     <p>$28</p>
                </div>

              <button>Add</button>
          
       
          </div>
    
          


    </div>
  )
}
