import { useState } from 'react'
import './ProductDetail'

function ProductDetail () {
  const [count, setCount] = useState(0)
  return (
    <div className='shadow-2xl  flex gap-8 w-300 mx-auto p-7 py-8 my-5'>
    <img className='w-[50%] ' src="https://codeyogi.io/coffee-mug.jpeg" alt="" />
    <div className='space-y-3'>
    <h1 className='text-4xl text-gray-800'>Black Printed Coffee Mug</h1>
    <p className='text-2xl font-bold text-gray-800'>$15.00</p>
    <p className='text-gray-800 text-xl'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Architecto magni similique nulla deserunt, dolorum illum nam repellat omnis neque error. Deserunt in explicabo facere? Minus doloribus accusamus corporis consectetur deserunt.</p>
    <input className='border-2 border-gray-400  w-12 mr-2 py-1 text-xl px-2 ' value="1" name="" id=""  />
    <button className='bg-red-600 text-white px-14 py-2 rounded-md '>Add to Cart</button>
    </div>
    </div>
    
  )
}
export default ProductDetail 