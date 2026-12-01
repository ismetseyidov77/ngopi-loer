import { useState } from "react";
import { Menu, ShoppingCart, User } from "lucide-react";
import LogoImg from '../../assets/Logo/ngopi-logo.png'

function Navbar() {

    // isOpen state for dropdown 
    const [isOpen, setIsOpen] = useState(false)

    // toggle menu onClick for button side 
    const toggleMenu = () => setIsOpen((prev) => !prev)

    return (
        <header className="relative flex justify-between items-center px-3 py-6 md:px-4 md:py-7">
            <div className="flex gap-x-3">
                {/* Menu Icon Button  */}
                <button className="cursor-pointer" onClick={toggleMenu}><Menu className="text-white md:hidden" />
                </button>
                {/* Logo Img Side  */}
                <img src={LogoImg} alt="Logo image" className="w-auto h-auto" />
            </div>
            {/* Naviagtion Menu Side  */}
            <nav className="hidden md:flex md:justify-between md:items-center">
                <ul className="flex gap-x-3 list-none text-xl text-white/80 font-rubik font-medium">
                    <li><a href="#home" className="text-primary hover:text-white transition-colors duration-300">Home</a></li>
                    <li><a href="#about" className="hover:text-primary transition-colors duration-300">About Us</a></li>
                    <li><a href="#menu" className="hover:text-primary transition-colors duration-300">Our Menu</a></li>
                    <li><a href="#contact" className="hover:text-primary transition-colors duration-300">Contact Us</a></li>
                </ul>
            </nav>
            {/* Icon Lucide Side  */}
            <div className="flex gap-x-1 md:gap-x-4">
                <button className="bg-white/30 rounded-full w-8 h-8 md:w-12 md:h-12 flex justify-center items-center cursor-pointer hover:bg-white/50 transition-colors duration-300"><ShoppingCart className="text-white w-4 h-4 md:w-6 md:h-6" /></button>
                <button className="bg-white/30 rounded-full w-8 h-8 md:w-12 md:h-12 flex justify-center items-center cursor-pointer hover:bg-white/50 transition-colors duration-300"><User className="text-white w-4 h-4 md:w-6 md:h-6" /></button>
            </div>
            {/* dropdown menu side and isOpen && */}
            {isOpen && <div className="absolute top-full left-0 md:hidden w-full py-5 bg-dark/90">
                <ul className="flex flex-col justify-center items-center my-3 gap-y-2 list-none text-xl text-white/80 font-rubik font-medium" onClick={() => setIsOpen(false)}>
                    <li><a href="#home" className="hover:text-primary transition-colors duration-300">Home</a></li>
                    <li><a href="#about" className="hover:text-primary transition-colors duration-300">About Us</a></li>
                    <li><a href="#menu" className="hover:text-primary transition-colors duration-300">Our Menu</a></li>
                    <li><a href="#contact" className="hover:text-primary transition-colors duration-300">Contact Us</a></li>
                </ul>
            </div>}
        </header>
    )
}

export default Navbar;