"use client"
import Link from "next/link";
import { useState } from "react";
import { IoPersonAddSharp } from "react-icons/io5";
import { TiShoppingCart } from "react-icons/ti";
import { RxHamburgerMenu } from "react-icons/rx";
import { themeColors} from "../data/Root"
import { useContext } from "react";
import { CounterContext } from "../Context/Counter";
const Navbar = () =>{
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const { count } = useContext(CounterContext);

    return(<>
        <header className= {`shadow border border-${themeColors.background} z-50 rounded-full max-w-[80%] max-md:max-w-[95%] mx-auto m-4 text-gray-200 bg-gray-800`} >
                <div className=' flex max-sm:flex-col items-center justify-between max-w-[85%] mx-auto max-md:wx-full'>
                    <div className="p-4 flex gap-x-8 items-center justify-between max-sm:w-full max-md:w-full">
                        <h1 className="text-2xl font-bold text-gray-200">Watche</h1>
                        <div className="md:hidden">
                            <RxHamburgerMenu className="text-2xl text-gray-200 cursor-pointer" onClick={() => setIsMenuOpen(!isMenuOpen)}/>
                        </div>
                    </div>
                    <div>
                        <ul className="max-md:hidden flex ">
                            <Link className="inline-block mx-4 cursor-pointer text-center w-full"  href={"/"}>Home</Link>
                            <Link className="inline-block mx-4 cursor-pointer text-center w-full"  href={"/About"}>About</Link>
                            <Link className="inline-block mx-4 cursor-pointer text-center w-full"  href={"/Productd"}>Products</Link>
                            <Link className="inline-block mx-4 cursor-pointer text-center w-full"  href={"/Contact"}>Contact</Link>
                        </ul> 

                    </div> 

                    <div className="p-4  flex gap-x-8 items-center justify-center max-md:hidden ">
                        <div className="">
                            <IoPersonAddSharp className="text-2xl text-gray-200" />
                        </div>
                        <div className="relative">
                            <Link href="/Cart">
                            <TiShoppingCart className="text-2xl text-gray-200 size-6" />
                            <span className="bg-red-600 text-center text-white rounded-full w-6 h-6 absolute -top-3.75 right-2">{count}</span>
                            </Link>
                        </div>
                    </div>
                </div>     
        </header>
        
        <div className={`${isMenuOpen ? 'flex' : 'hidden'} md:hidden -mt-4 `}>
                <ul className="flex flex-col items-center justify-center w-full bg-gray-800 text-gray-200 rounded-4xl shadow-lg position: absolute z-10 ease-in-out ">
                    {/* Navigation items can be added here */}
                    <Link className="inline-block mx-4 cursor-pointer text-center py-4 hover:bg-gray-500  w-full" onClick={() => setIsMenuOpen(!isMenuOpen)} href={"/"}>Home</Link>
                    <Link className="inline-block mx-4 cursor-pointer text-center py-4 hover:bg-gray-500  w-full" onClick={() => setIsMenuOpen(!isMenuOpen)} href={"/About"}>About</Link>
                    <Link className="inline-block mx-4 cursor-pointer text-center py-4 hover:bg-gray-500  w-full" onClick={() => setIsMenuOpen(!isMenuOpen)} href={"/Productd"}>Products</Link>
                    <Link className="inline-block mx-4 cursor-pointer text-center py-4 hover:bg-gray-500  w-full" onClick={() => setIsMenuOpen(!isMenuOpen)} href={"/Contact"}>Contact</Link>
                </ul>   
        </div>
    </>)
}
              
export default Navbar;