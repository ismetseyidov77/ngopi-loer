import React from "react";
import Navbar from "../Navbar/Navbar";
import Hero from "../Hero/Hero";

function Header({cartItems, cartCount, onRemoveFromCart, isLoggedIn}) {
    return (
        // Header background image side 
        <section className="bg-header w-full h-218 bg-cover bg-center flex flex-col">
            {/* Navbar side  */}
            <Navbar cartItems={cartItems} cartCount={cartCount} onRemoveFromCart={onRemoveFromCart} isLoggedIn={isLoggedIn} />
            {/* Hero side  */}
            <Hero />
        </section>
    )
}

export default Header;