import React from "react";
import { useState } from "react";
import Header from "./components/Header/Header";
import About from "./components/About/About";
import Features from "./components/Features/Features";
import OurMenu from "./components/OurMenu/OurMenu";
import Footer from "./components/Footer/Footer";


function App() {

  // add to cart side state

  const [cartItems, setCartItems] = useState([])

  // logg in check state
  
  const [isLoggedIn, setIsLoggedIn] = useState(false)

  // add to cart function 

  const addToCart = (product) => setCartItems((prevItems) => {
    const existingItem = prevItems.find(item => item.id === product.id)

    if (existingItem) {
      return prevItems.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item)
    }

    return [...prevItems, { ...product, quantity: 1 }]
  })

  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0)


  // remove product click side 

  const removeFromCart = (id) => {
    setCartItems((prevItems) => prevItems.filter((item) => item.id !== id));
  };

  return (
    <>
      <Header cartItems={cartItems} cartCount={cartCount} onRemoveFromCart={removeFromCart} isLoggedIn={isLoggedIn} />
      <About />
      <Features />
      <OurMenu onAddToCart={addToCart} />
      <Footer />
    </>
  )
}

export default App;