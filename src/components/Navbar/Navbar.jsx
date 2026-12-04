import { useState } from "react";
import { Menu, ShoppingCart, User, Trash2 } from "lucide-react";
import { FaGoogle, FaFacebookF, FaApple } from "react-icons/fa";
import LogoImg from '../../assets/Logo/ngopi-logo.png'

function Navbar({ cartItems, cartCount, onRemoveFromCart, isLoggedIn }) {

    // isOpen state for dropdown 
    const [isOpen, setIsOpen] = useState(false)

    // isCartOpen state for order 
    const [isCartOpen, setIsCartOpen] = useState(false)

    // toggle menu onClick for button side 
    const toggleMenu = () => setIsOpen((prev) => !prev)

    // login warning state 

    const [orderError, setOrderError] = useState(false)


    // user dropdown state 

    const [isUserOpen, setIsUserOpen] = useState(false);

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
            <div className="relative flex gap-x-1 md:gap-x-4">
                <button onClick={() => setIsCartOpen((prev) => !prev)} className="bg-white/30 rounded-full w-8 h-8 md:w-12 md:h-12 flex justify-center items-center cursor-pointer hover:bg-white/50 transition-colors duration-300 relative"><ShoppingCart className="text-white w-4 h-4 md:w-6 md:h-6" />{
                    cartCount > 0 && (
                        <span className="absolute -top-1 -right-1 bg-primary text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">{cartCount}</span>
                    )
                }</button>
                <button onClick={() => setIsUserOpen((prev) => !prev)} className="bg-white/30 rounded-full w-8 h-8 md:w-12 md:h-12 flex justify-center items-center cursor-pointer hover:bg-white/50 transition-colors duration-300"><User className="text-white w-4 h-4 md:w-6 md:h-6" /></button>
                {/* User Side Dropdown  */}
                {
                    isUserOpen && (
                        <div className="absolute right-0 top-full mt-3 w-72 sm:w-80 bg-white rounded-2xl shadow-xl p-5 z-50 text-dark-secondary font-rubik">
                            <form className="flex flex-col gap-y-3" onSubmit={(e) => e.preventDefault()}>
                                <input className="w-full px-3 py-2 text-sm border border-gray-200 rounded-xl focus:outline-none focus:border-primary" type="email" placeholder="Email" />
                                <input className="w-full px-3 py-2 text-sm border border-gray-200 rounded-xl focus:outline-none focus:border-primary" type="password" placeholder="Password" />
                                <span className="text-gray-500 text-sm text-center">Or sign in with social accounts</span>
                                <div className="flex justify-center gap-x-3 mt-1">
                                    <button type="button" className="w-9 h-9 rounded border border-gray-200 flex items-center justify-center text-gray-600 hover:border-primary hover:text-primary cursor-pointer tansition-colors duration-300">
                                        <FaGoogle />
                                    </button>
                                    <button type="button" className="w-9 h-9 rounded border border-gray-200 flex items-center justify-center text-gray-600 hover:border-primary hover:text-primary cursor-pointer tansition-colors duration-300">
                                        <FaFacebookF />
                                    </button>
                                    <button type="button" className="w-9 h-9 rounded border border-gray-200 flex items-center justify-center text-gray-600 hover:border-primary hover:text-primary cursor-pointer tansition-colors duration-300">
                                        <FaApple />
                                    </button>
                                </div>
                                <div className="w-full flex flex-col">
                                    <button type="button" className="bg-primary px-7 py-3 my-2 rounded-lg text-white cursor-pointer font-rubik text-base font-bold text-sm/5 hover:bg-primary/70 transition-colors duration-300 lg:col-start-1 lg:justify-self-start">Log In</button>
                                    <button type="button" className="bg-primary px-7 py-3 my-2 rounded-lg text-white cursor-pointer font-rubik text-base font-bold text-sm/5 hover:bg-primary/70 transition-colors duration-300 lg:col-start-1 lg:justify-self-start">Sign Up</button>
                                </div>
                            </form>
                        </div>
                    )
                }

                {/* order cart open Dropdown */}
                {isCartOpen && (
                    <div className="absolute right-0 top-full mt-3 w-72 sm:w-80 bg-white rounded-2xl shadow-xl p-4 z-50 text-dark-secondary font-rubik">
                        {cartItems.length === 0 ? (
                            <p className="text-center text-sm text-gray-500 py-2">Your cart is empty</p>
                        ) : (
                            <div className="flex flex-col gap-y-3">
                                {cartItems.map((item) => (
                                    <div key={item.id} className="flex items-center justify-between gap-x-3 border-b border-gray-100 pb-2">
                                        <img src={item.img} alt={item.title} className="w-12 h-12 rounded-lg object-cover" />
                                        <div className="flex-1">
                                            <h4 className="text-sm font-semibold">{item.title}</h4>
                                            <span className="text-xs text-gray-500">{item.price}</span>
                                        </div>
                                        <span className="text-sm font-bold text-primary">x{item.quantity}</span>
                                        {/* button delete product side  */}
                                        <button onClick={() => onRemoveFromCart(item.id)} className="text-red-500 hover:text-red-700 cursor-pointer transition-colors"><Trash2 className="w-4 h-4" /></button>
                                    </div>
                                ))}
                                {orderError && <p className="text-red-500 text-xs text-center font-medium">Please log in to compolete your order</p>}
                                <button className="w-full mt-1 bg-primary text-white text-sm font-medium py-2.5 rounded-xl cursor-pointer hover:bg-primary/90 transition-colors duration-300"
                                    onClick={() => {
                                        if (!isLoggedIn) {
                                            setOrderError(true);
                                        }
                                    }}
                                >
                                    Order Now
                                </button>
                            </div>
                        )}
                    </div>
                )}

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