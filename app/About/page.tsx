import Link from "next/link";
import {themeColors} from "../data/Root"

const About = () =>{
    return(<>
    <div className=" flex flex-col items-center justify-center max-w-[80%] m-auto my-20">
        <h1 className="text-4xl py-10 font-bold">About</h1>
        <div className="flex  items-center justify-center max-md:flex-col">
            <div className="w-[40%] m-auto max-md:w-full max-md:py-3 shadow-2xl/30">
                <img src='./images/BransStory.jpg' alt="AboutPhoto"  className="w-full"/>
            </div>
            <div className="w-[40%] m-auto max-md:w-full max-md:py-3  " >
                <p className={`text-md text-${themeColors.textInvert}`}>
                Lorem ipsum dolor sit amet consectetur, adipisicing elit. Explicabo eius error, laboriosam magnam, nulla exercitationem cum provident natus quo, aut odit quae? Dolorem cupiditate quis placeat ut unde ea quod!
                Lorem ipsum dolor sit amet consectetur, adipisicing elit. Explicabo eius error, laboriosam magnam, nulla exercitationem cum provident natus quo, aut odit quae? Dolorem cupiditate quis placeat ut unde ea quod!
                </p> 

            <button className="bg-gray-800 text-white py-5 px-10 my-5 hover:bg-gray-700"><Link href={"/About"}>Read More</Link></button>
            </div>
        </div>
    </div>
    </>)
}
export default About;