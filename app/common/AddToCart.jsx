"use client"
import { useContext } from "react";
import { CounterContext } from "../Context/Counter";

const AddToCart = () => {
  const { increment } = useContext(CounterContext);
  return (
    <>
       <button 
        onClick={increment}
        className="mt-4 px-6 py-2 bg-gray-900 text-white rounded-b-xl w-full hover:bg-gray-800 transition cursor-pointer">   
           Add to Cart    
       </button> 
    </>
  );
}

export default AddToCart;