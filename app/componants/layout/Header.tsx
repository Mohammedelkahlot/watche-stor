"use client"
import { TiShoppingCart } from "react-icons/ti";
import { IoPersonAddSharp } from "react-icons/io5";
import { RxHamburgerMenu } from "react-icons/rx";
import { useState }from 'react';
const Header = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    return (
        <>
        <header className=" shadow border border-gray-900 z-50 rounded-full max-w-[80%] max-md:max-w-[95%] mx-auto m-4 bg-gray-100 ">
            <div className='flex max-sm:flex-col items-center justify-between max-w-[85%] mx-auto max-md:wx-full'>
                <div className="p-4 flex gap-x-8 items-center justify-between max-sm:w-full max-md:w-full">
                    <h1 className="text-2xl font-bold text-gray-900">Wotche</h1>
                    <div className="md:hidden">
                        <RxHamburgerMenu className="text-2xl text-gray-900 cursor-pointer" onClick={() => setIsMenuOpen(!isMenuOpen)}/>
                    </div>
                </div>
                <div>
                    <ul className="max-md:hidden ">
                        {/* Navigation items can be added here */}
                        <li className="inline-block mx-4 cursor-pointer hover:bg-[#EDF0F2]">Home</li>
                        <li className="inline-block mx-4 cursor-pointer hover:bg-[#EDF0F2]">Collection</li>
                        <li className="inline-block mx-4 cursor-pointer hover:bg-[#EDF0F2]">About</li>
                        <li className="inline-block mx-4 cursor-pointer hover:bg-[#EDF0F2]">Contact</li>
                    </ul> 

                </div> 

                <div className="p-4  flex gap-x-8 items-center justify-center max-md:hidden ">
                    <div className="">
                        <IoPersonAddSharp className="text-2xl text-gray-900" />
                    </div>
                    <div className="relative">
                        <TiShoppingCart className="text-2xl text-gray-900 size-6" />
                        <span className="bg-red-600 text-center text-white rounded-full w-6 h-6 absolute -top-3.75 right-2">0</span>
                    </div>
                </div>
            </div>   

            
        </header>
            <div className={`${isMenuOpen ? 'flex' : 'hidden'} md:hidden -mt-4 `}>
                <ul className="flex flex-col items-center justify-center w-full bg-gray-100 rounded-4xl shadow-lg position: absolute z-10 ease-in-out ">
                    {/* Navigation items can be added here */}
                    <li className="inline-block mx-4 cursor-pointer py-3 hover:bg-[#EDF0F2] text-center w-full" onClick={() => setIsMenuOpen(!isMenuOpen)}>Home</li>
                    <li className="inline-block mx-4 cursor-pointer py-3 hover:bg-[#EDF0F2] text-center w-full" onClick={() => setIsMenuOpen(!isMenuOpen)}>Collection</li>
                    <li className="inline-block mx-4 cursor-pointer py-3 hover:bg-[#EDF0F2] text-center w-full" onClick={() => setIsMenuOpen(!isMenuOpen)}>About</li>
                    <li className="inline-block mx-4 cursor-pointer py-3 hover:bg-[#EDF0F2] text-center w-full" onClick={() => setIsMenuOpen(!isMenuOpen)}>Contact</li>
                </ul>   
            </div>
        </>
    );
}

export default Header;
