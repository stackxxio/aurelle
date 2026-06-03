import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ShoppingBag, Heart, Shield } from 'lucide-react';
import { Link } from 'react-router-dom';

const Navbar = ({ cartCount, wishlistCount }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavLinkClick = (e, targetId) => {
    const element = document.getElementById(targetId);
    if (element) {
      e.preventDefault();
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav className={`fixed top-6 left-1/2 -translate-x-1/2 z-[1000] transition-all duration-700 w-[95%] max-w-7xl rounded-full border border-luxury-white/10 ${
      isScrolled ? 'py-4 glass shadow-2xl' : 'py-6 bg-luxury-charcoal/20 backdrop-blur-md'
    }`}>
      <div className="container mx-auto px-8 md:px-12 flex items-center justify-between">

        {/* Left Side: Navigation */}
        <div className="hidden lg:flex items-center space-x-12 flex-1">
          <Link
            to="/"
            onClick={(e) => handleNavLinkClick(e, 'collections-section')}
            className="relative group text-[10px] uppercase tracking-[0.4em] text-luxury-white/60 hover:text-luxury-gold transition-all duration-500"
          >
            Collections
            <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-0 h-[1px] bg-luxury-gold transition-all duration-500 group-hover:w-full" />
          </Link>
          <Link
            to="/"
            onClick={(e) => handleNavLinkClick(e, 'about-section')}
            className="relative group text-[10px] uppercase tracking-[0.4em] text-luxury-white/60 hover:text-luxury-gold transition-all duration-500"
          >
            About
            <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-0 h-[1px] bg-luxury-gold transition-all duration-500 group-hover:w-full" />
          </Link>
        </div>

        {/* Center: Logo */}
        <div className="flex-none text-center">
          <Link to="/" className="flex flex-col items-center">
            <span className="text-xl md:text-2xl font-serif tracking-[0.3em] text-luxury-white mb-0.5">AURELLE</span>
            <span className="text-[7px] uppercase tracking-[0.6em] text-luxury-gold opacity-80">Living Architecture</span>
          </Link>
        </div>

        {/* Right Side: Navigation & Icons */}
        <div className="hidden lg:flex items-center justify-end space-x-12 flex-1">
          <Link
            to="/"
            onClick={(e) => handleNavLinkClick(e, 'journal-section')}
            className="relative group text-[10px] uppercase tracking-[0.4em] text-luxury-white/60 hover:text-luxury-gold transition-all duration-500"
          >
            Journal
            <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-0 h-[1px] bg-luxury-gold transition-all duration-500 group-hover:w-full" />
          </Link>
          <Link
            to="/admin"
            className="relative group text-[10px] uppercase tracking-[0.4em] text-luxury-gold/80 hover:text-luxury-white transition-all duration-500 flex items-center space-x-1.5"
          >
            <Shield size={10} />
            <span>Admin</span>
            <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-0 h-[1px] bg-luxury-white transition-all duration-500 group-hover:w-full" />
          </Link>

          <div className="flex items-center space-x-8 ml-8 pl-8 border-l border-luxury-white/10">
            {/* Wishlist Icon */}
            <Link 
              to="/wishlist"
              className="text-luxury-white/40 hover:text-luxury-gold transition-colors duration-500 relative flex items-center justify-center"
            >
              <Heart size={18} strokeWidth={1} />
              <AnimatePresence>
                {wishlistCount > 0 && (
                  <motion.span 
                    key={`wishlist-${wishlistCount}`}
                    initial={{ scale: 0.3, opacity: 0 }}
                    animate={{ scale: [1.4, 0.9, 1], opacity: 1 }}
                    exit={{ scale: 0, opacity: 0 }}
                    transition={{ type: "spring", stiffness: 400, damping: 15 }}
                    className="absolute -top-2 -right-2 text-[8px] bg-luxury-gold text-luxury-charcoal w-4 h-4 rounded-full flex items-center justify-center font-bold"
                  >
                    {wishlistCount}
                  </motion.span>
                )}
              </AnimatePresence>
            </Link>

            {/* Cart Icon */}
            <Link 
              to="/cart"
              className="text-luxury-white/40 hover:text-luxury-gold transition-colors duration-500 relative flex items-center justify-center"
            >
              <ShoppingBag size={18} strokeWidth={1} />
              <AnimatePresence>
                {cartCount > 0 && (
                  <motion.span 
                    key={`cart-${cartCount}`}
                    initial={{ scale: 0.3, opacity: 0 }}
                    animate={{ scale: [1.4, 0.9, 1], opacity: 1 }}
                    exit={{ scale: 0, opacity: 0 }}
                    transition={{ type: "spring", stiffness: 400, damping: 15 }}
                    className="absolute -top-2 -right-2 text-[8px] bg-luxury-gold text-luxury-charcoal w-4 h-4 rounded-full flex items-center justify-center font-bold"
                  >
                    {cartCount}
                  </motion.span>
                )}
              </AnimatePresence>
            </Link>
          </div>
        </div>

        {/* Mobile Menu Trigger */}
        <div className="flex items-center space-x-4 lg:hidden">
          <Link to="/cart" className="text-luxury-white/60 relative flex items-center justify-center">
            <ShoppingBag size={20} strokeWidth={1} />
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 text-[7px] bg-luxury-gold text-luxury-charcoal w-3.5 h-3.5 rounded-full flex items-center justify-center font-bold">
                {cartCount}
              </span>
            )}
          </Link>
          <button 
            className="text-luxury-white/60 hover:text-luxury-gold transition-colors"
            onClick={() => setIsMobileMenuOpen(true)}
          >
            <Menu size={24} strokeWidth={1} />
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-luxury-charcoal z-[2000] flex flex-col p-12 overflow-hidden"
          >
            <div className="grain-overlay opacity-[0.05]" />
            
            <div className="flex justify-between items-center mb-24 relative z-10">
              <span className="text-2xl font-serif tracking-[0.3em]">AURELLE</span>
              <button 
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-luxury-white/60 hover:text-luxury-gold transition-all duration-500"
              >
                <X size={40} strokeWidth={1} />
              </button>
            </div>
            
            <div className="flex flex-col space-y-8 relative z-10">
              <Link
                to="/"
                onClick={(e) => { setIsMobileMenuOpen(false); handleNavLinkClick(e, 'hero-section'); }}
                className="text-4xl font-serif hover:text-luxury-gold transition-colors"
              >
                Home
              </Link>
              <Link
                to="/"
                onClick={(e) => { setIsMobileMenuOpen(false); handleNavLinkClick(e, 'collections-section'); }}
                className="text-4xl font-serif hover:text-luxury-gold transition-colors"
              >
                Collections
              </Link>
              <Link
                to="/"
                onClick={(e) => { setIsMobileMenuOpen(false); handleNavLinkClick(e, 'about-section'); }}
                className="text-4xl font-serif hover:text-luxury-gold transition-colors"
              >
                About
              </Link>
              <Link
                to="/"
                onClick={(e) => { setIsMobileMenuOpen(false); handleNavLinkClick(e, 'journal-section'); }}
                className="text-4xl font-serif hover:text-luxury-gold transition-colors"
              >
                Journal
              </Link>
              <Link
                to="/admin"
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-4xl font-serif text-luxury-gold hover:text-luxury-white transition-colors"
              >
                Admin Panel
              </Link>
              <Link
                to="/wishlist"
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-4xl font-serif hover:text-luxury-gold transition-colors"
              >
                Wishlist ({wishlistCount})
              </Link>
            </div>

            <div className="mt-auto pt-12 border-t border-luxury-white/5 flex flex-col space-y-8 relative z-10">
              <div className="flex justify-between items-end">
                <p className="text-luxury-gray/40 text-xs max-w-[200px] leading-relaxed">
                  Design with intention. <br />
                  Live with elegance.
                </p>
                <div className="flex flex-col space-y-2 text-right">
                  <span className="text-[10px] uppercase tracking-widest text-luxury-gold">Instagram</span>
                  <span className="text-[10px] uppercase tracking-widest text-luxury-gold">Pinterest</span>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
