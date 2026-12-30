import { useState } from "react";

function Nav() {
    const [open, setOpen] = useState("translate-x-full invisible");

    return (
        <div>
            <nav className="hidden lg:block ">
                <div className="w-full bg-bg  flex justify-between items-center 
            text-1xl text-white px-3  border-b h-16 border-b-[#2a2a2a] fixed top-0 z-50">
                    <h1 className="text-[#f97316] text-2xl font-bold">SHUBHAM</h1>
                    <ul className="flex gap-10 items-center">
                        <li className="hover:text-orange-500 w-full h-10 flex items-center justify-center"> <a href="#home" className="cursor-pointer">HOME</a></li>
                        <li className="hover:text-orange-500 w-full h-10 flex items-center justify-center"> <a href="#about" className=" cursor-pointer">ABOUT</a></li>
                        <li className="hover:text-orange-500 w-full h-10 flex items-center justify-center"> <a href="#skill" className=" cursor-pointer">SKILLS</a></li>
                        <li className="hover:text-orange-500 w-full h-10 flex items-center justify-center"> <a href="#project" className="cursor-pointer">PROJECT</a></li>
                        <li className="hover:text-orange-500 w-full h-10 flex items-center justify-center"> <a href="#education" className=" cursor-pointer">EDUCATION</a></li>
                    </ul>
                     <a href="#contact" className="cursor-pointer bg-orange-500 px-2 py-2 rounded-1xl">CONTACT</a>
                </div>
            </nav>

            <nav className="lg:hidden">
                <div className="w-full bg-bg  flex justify-between items-center 
            text-1xl text-white px-3  border-b h-16 border-b-[#2a2a2a] fixed top-0 z-50">
                    <h1 className="text-[#f97316] text-2xl font-bold">SHUBHAM</h1>
                    <button onClick={() => setOpen("translate-x-0 visible")} className="cursor-pointer "><i class="fa-solid fa-bars"></i></button>
                </div>
                <div className={`bg-black w-1/2 h-dvh   py-4 right-0 ${open} top-0  z-100 fixed text-white  justify-center transition-transform duration-300`}>
                    <ul className="flex flex-col items-center">
                        <button onClick={() => setOpen("translate-x-full invisible")} className="self-end {open} mx-4 cursor-pointer"><i class="fa-solid fa-xmark"></i></button>
                        <li className="hover:bg-orange-500 w-full h-10 flex items-center justify-center"> <a onClick={()=> setOpen("translate-x-full invisible")} href="#home" className="cursor-pointer">HOME</a></li>
                        <li className="hover:bg-orange-500 w-full h-10 flex items-center justify-center"> <a onClick={()=> setOpen("translate-x-full invisible")} href="#about" className=" cursor-pointer">ABOUT</a></li>
                        <li className="hover:bg-orange-500 w-full h-10 flex items-center justify-center"> <a onClick={()=> setOpen("translate-x-full invisible")} href="#skill" className=" cursor-pointer">SKILLS</a></li>
                        <li className="hover:bg-orange-500 w-full h-10 flex items-center justify-center"> <a onClick={()=> setOpen("translate-x-full invisible")} href="#project" className="cursor-pointer">PROJECT</a></li>
                        <li className="hover:bg-orange-500 w-full h-10 flex items-center justify-center"> <a onClick={()=> setOpen("translate-x-full invisible")} href="#education" className=" cursor-pointer">EDUCATION</a></li>
                        <li className="hover:bg-orange-500 w-full h-10 flex items-center justify-center"> <a onClick={()=> setOpen("translate-x-full invisible")} href="#contact" className="cursor-pointer">CONTACT</a></li>
                    </ul>

                </div>
            </nav>
        </div>
    )
}

export default Nav;