import React, { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Routes, Route, useLocation } from 'react-router-dom'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Collections from './components/Collections'
import ProductShowcase from './components/ProductShowcase'
import About from './components/About'
import Journal from './components/Journal'
import Footer from './components/Footer'
import CartPage from './components/CartPage'
import WishlistPage from './components/WishlistPage'
import Checkout from './components/Checkout'
import AdminDashboard from './components/AdminDashboard'
import IntroCollage from './components/IntroCollage'

function App() {
  const location = useLocation();
  const isAdminPath = location.pathname.startsWith('/admin');

  // Skip preloader if already seen in session
  const [showIntro, setShowIntro] = useState(() => {
    if (isAdminPath) return false;
    return !sessionStorage.getItem('aurelle_intro_seen');
  });

  // Cart & Wishlist States
  const [cart, setCart] = useState(() => {
    const saved = localStorage.getItem('aurelle_cart');
    return saved ? JSON.parse(saved) : [];
  });
  const [wishlist, setWishlist] = useState(() => {
    const saved = localStorage.getItem('aurelle_wishlist');
    return saved ? JSON.parse(saved) : [];
  });

  // Sync states to local storage
  useEffect(() => {
    localStorage.setItem('aurelle_cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('aurelle_wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  // Cart Operations
  const addToCart = (product) => {
    setCart((prevCart) => {
      const existing = prevCart.find((item) => item._id === product._id);
      if (existing) {
        return prevCart.map((item) =>
          item._id === product._id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prevCart, { ...product, quantity: 1 }];
    });
  };

  const removeFromCart = (productId) => {
    setCart((prevCart) => prevCart.filter((item) => item._id !== productId));
  };

  const updateCartQuantity = (productId, quantity) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    setCart((prevCart) =>
      prevCart.map((item) =>
        item._id === productId ? { ...item, quantity } : item
      )
    );
  };

  const clearCart = () => {
    setCart([]);
  };

  // Wishlist Operations
  const toggleWishlist = (product) => {
    setWishlist((prevWishlist) => {
      const isAlreadyIn = prevWishlist.some((item) => item._id === product._id);
      if (isAlreadyIn) {
        return prevWishlist.filter((item) => item._id !== product._id);
      }
      return [...prevWishlist, product];
    });
  };

  const handleIntroComplete = () => {
    setShowIntro(false);
    sessionStorage.setItem('aurelle_intro_seen', 'true');
  };

  return (
    <div className="relative min-h-screen bg-luxury-charcoal selection:bg-luxury-gold selection:text-luxury-charcoal overflow-x-hidden">
      {/* Preloader Intro Collage */}
      <AnimatePresence>
        {showIntro && (
          <IntroCollage onComplete={handleIntroComplete} />
        )}
      </AnimatePresence>

      {/* Grain Overlay */}
      <div className="grain-overlay" />

      {/* Conditional Layout Routing */}
      {isAdminPath ? (
        <Routes>
          <Route path="/admin" element={<AdminDashboard />} />
        </Routes>
      ) : (
        <>
          <Navbar 
            cartCount={cart.reduce((total, item) => total + item.quantity, 0)} 
            wishlistCount={wishlist.length} 
          />
          
          <main>
            <Routes>
              {/* Client Landing Page */}
              <Route path="/" element={
                <>
                  <Hero />
                  <Collections />
                  <ProductShowcase addToCart={addToCart} toggleWishlist={toggleWishlist} wishlist={wishlist} />
                  <About />
                  <Journal />
                </>
              } />
              
              {/* Separate Minimal Cart Page */}
              <Route path="/cart" element={
                <CartPage 
                  cart={cart} 
                  updateQuantity={updateCartQuantity} 
                  removeFromCart={removeFromCart} 
                />
              } />

              {/* Separate Minimal Wishlist Page */}
              <Route path="/wishlist" element={
                <WishlistPage 
                  wishlist={wishlist} 
                  toggleWishlist={toggleWishlist} 
                  addToCart={addToCart} 
                />
              } />

              {/* Checkout Page */}
              <Route path="/checkout" element={
                <Checkout cart={cart} clearCart={clearCart} />
              } />
            </Routes>
          </main>

          <Footer />
        </>
      )}
    </div>
  )
}

export default App
