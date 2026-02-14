"use client"
import { useState } from 'react';
import Link from 'next/link';
import {themeColors} from "../data/Root"

const Hero = () => {
const [currentImage, setCurrentImage] = useState('/images/mkStor-1.svg');
const [isFading, setIsFading] = useState(false);

type ColorKey = '#786c6e' | '#060d0d' | '#4d302c' | '#3f3536' | '#ecc291' | '#91735b';

const images: Record<ColorKey, string> = {
    '#786c6e': '/public/images/mkStor-2',
    '#060d0d': '/images/mkStor-3.svg',
    '#4d302c': '/images/mkStor-4.svg',
    '#3f3536': '/images/mkStor-5.svg',
    '#ecc291': '/images/mkStor-6.svg',
    '#91735b': '/images/mkStor-7.svg',
};
 
const handleHreo = (color: string) => {
    if (!images[color as keyof typeof images]) return;
    
    setIsFading(true);
    
    setTimeout(() => {
      setCurrentImage(images[color as keyof typeof images]);
      setIsFading(false);
    }, 300);
};
 
    return (
        <>
          <div className="hero-section flex flex-col md:flex-row items-center justify-between max-w-[70%] mx-auto my-8 gap-8 h-150 max-md:h-auto">
            <div className="contant-hero text-section max-md:text-center" >
                <h1 className="text-4xl text-gray-800 font-bold">TIMELESS ELEGANCE</h1>
                <p className="text-lg text-gray-700 mt-2">Classic Watches Collection <br/>  lorem ipsum dolor sit amet</p>

                
                  <button className="mt-4 px-6 py-2 bg-gray-800 text-white rounded-full hover:bg-gray-800 transition cursor-pointer"><Link href="/Collection">Shop Collection</Link></button>
               
                

                <div className="mt-6">
                        <span className="inline-block cursor-pointer w-4 h-4 bg-[#786c6e] rounded-full mx-2" onClick={() => handleHreo("#786c6e")}></span>
                        <span className="inline-block cursor-pointer w-4 h-4 bg-[#060d0d] rounded-full mx-2" onClick={() => handleHreo("#060d0d")}></span>
                        <span className="inline-block cursor-pointer w-4 h-4 bg-[#4d302c] rounded-full mx-2" onClick={() => handleHreo("#4d302c")}></span>
                        <span className="inline-block cursor-pointer w-4 h-4 bg-[#3f3536] rounded-full mx-2" onClick={() => handleHreo("#3f3536")}></span>
                        <span className="inline-block cursor-pointer w-4 h-4 bg-[#ecc291] rounded-full mx-2" onClick={() => handleHreo("#ecc291")}></span>
                        <span className="inline-block cursor-pointer w-4 h-4 bg-[#91735b] rounded-full mx-2" onClick={() => handleHreo("#91735b")}></span>
                </div>
            </div>
            
            <div className="w-120 max-md:w-full">
                <img
                    src={currentImage}
                    alt="Hero Watch"
                    className={` img w-full transition-opacity duration-300 ${
                        isFading ? "opacity-0" : "opacity-100"
                    }`}
                    />

            </div>
          </div>  
        </>
    );

 };
export default Hero;
