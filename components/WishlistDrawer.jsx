import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Heart, ShoppingBag, ArrowRight } from 'lucide-react';

const WishlistDrawer = ({ isOpen, onClose, wishlist, toggleWishlist, addToCart }) => {
  
  const handleExploreClick = () => {
    onClose();
    const element = document.getElementById('products-section');
    if (element) {
      // Delay slightly to let the drawer close animation finish smoothly
      setTimeout(() => {
        element.scrollIntoView({ behavior: 'smooth' });
      }, 350);
    }
  };

  const handleMoveToCart = (item) => {
    addToCart(item);
    // Remove from wishlist as it moves to the cart
    toggleWishlist(item);
  };

  const handleMoveAllToCart = () => {
    wishlist.forEach(item => {
      addToCart(item);
      toggleWishlist(item);
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className={`fixed inset-0 z-50 flex justify-end ${isOpen ? 'pointer-events-auto' : 'pointer-events-none'}`}
    >
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-luxury-charcoal/60 backdrop-blur-sm cursor-pointer"
        onClick={onClose}
      />

      {/* Drawer */}
      <motion.div
        initial={{ x: '100%' }}
        animate={{ x: 0 }}
        exit={{ x: '100%' }}
        transition={{ type: 'tween', duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        className="relative w-full max-w-md h-full glass border-l border-luxury-white/5 flex flex-col z-10 shadow-2xl"
      >
        {/* Header */}
        <div className="p-8 border-b border-luxury-white/5 flex justify-between items-center">
          <div className="flex items-center space-x-3">
            <Heart size={20} className="text-luxury-gold fill-luxury-gold" />
            <h3 className="text-xl uppercase tracking-widest font-serif text-luxury-white">Wishlist</h3>
            {wishlist.length > 0 && (
              <motion.span 
                key={wishlist.length}
                initial={{ scale: 0.6, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="text-[10px] bg-luxury-gold/20 text-luxury-gold px-2.5 py-0.5 rounded-full font-bold"
              >
                {wishlist.length}
              </motion.span>
            )}
          </div>
          <button 
            onClick={onClose}
            className="text-luxury-gray hover:text-luxury-white transition-colors p-1"
          >
            <X size={20} />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-8 space-y-4">
          <AnimatePresence initial={false}>
            {wishlist.length === 0 ? (
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="h-full flex flex-col items-center justify-center text-center space-y-4"
              >
                <Heart size={48} className="text-luxury-white/10" />
                <p className="text-luxury-gray text-sm tracking-wider">Your wishlist is empty.</p>
                <button 
                  onClick={handleExploreClick}
                  className="text-xs uppercase tracking-widest text-luxury-gold border-b border-luxury-gold pb-1 hover:text-luxury-white hover:border-luxury-white transition-all cursor-pointer font-bold"
                >
                  Explore Products
                </button>
              </motion.div>
            ) : (
              wishlist.map((item) => (
                <motion.div 
                  key={item._id}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, x: 50, scale: 0.9 }}
                  transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                  className="flex space-x-4 pb-4 border-b border-luxury-white/5 group"
                >
                  <div className="w-20 h-24 overflow-hidden bg-luxury-black border border-luxury-white/5 flex-shrink-0">
                    <img 
                      src={item.image} 
                      alt={item.name} 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                  </div>
                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex justify-between items-start">
                        <h4 className="text-base font-serif text-luxury-white group-hover:text-luxury-gold transition-colors">{item.name}</h4>
                        <p className="text-sm font-serif text-luxury-gold ml-2">{item.price}</p>
                      </div>
                      <p className="text-[10px] uppercase tracking-widest text-luxury-gray mt-1">{item.material}</p>
                    </div>
                    
                    <div className="flex justify-between items-center mt-3">
                      <button 
                        onClick={() => handleMoveToCart(item)}
                        className="flex items-center space-x-2 bg-luxury-white text-luxury-charcoal px-3 py-1.5 text-[9px] uppercase tracking-widest font-bold hover:bg-luxury-gold hover:text-luxury-charcoal transition-colors cursor-pointer"
                      >
                        <ShoppingBag size={10} />
                        <span>Move to Cart</span>
                      </button>
                      <button 
                        onClick={() => toggleWishlist(item)}
                        className="text-[9px] uppercase tracking-widest text-luxury-gray hover:text-red-400 transition-colors"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))
            )}
          </AnimatePresence>
        </div>

        {/* Footer */}
        {wishlist.length > 0 && (
          <div className="p-8 border-t border-luxury-white/5 bg-luxury-black/40">
            <button 
              onClick={handleMoveAllToCart}
              className="w-full bg-luxury-gold text-luxury-charcoal py-4 text-xs uppercase tracking-[0.2em] font-bold hover:bg-luxury-white hover:text-luxury-charcoal transition-all duration-300 flex items-center justify-center space-x-2 cursor-pointer"
            >
              <span>Move All to Cart</span>
              <ArrowRight size={14} />
            </button>
          </div>
        )}
      </motion.div>
    </motion.div>
  );
};

export default WishlistDrawer;
