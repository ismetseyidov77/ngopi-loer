import React from "react";
import { useState } from "react";
import Header from "./components/Header/Header";
import About from "./components/About/About";
import Features from "./components/Features/Features";
import OurMenu from "./components/OurMenu/OurMenu";
import Footer from "./components/Footer/Footer";


function App() {

  // add to cart side state

  const { cartItems, setCartItems } = useState([])

  // add to cart function 
  
  const addToCart = (product) => setCartItems((prevItems) => {
    const existingItem = prevItems.find(item => item.id === product.id)

    if (existingItem) {
      return prevItems.map(item => item.id === product.id ? { ...item, quantity: quantity + 1 } : item)
    }

    return [...prevItems, { ...product, quantity: 1 }]
  })


  return (
    <>
      <Header />
      <About />
      <Features />
      <OurMenu />
      <Footer />
    </>
  )
}

export default App;