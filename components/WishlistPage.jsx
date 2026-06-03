import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ShoppingBag, ArrowLeft, Trash2 } from 'lucide-react';

const WishlistPage = ({ wishlist, toggleWishlist, addToCart }) => {
  
  const handleMoveToCart = (item) => {
    addToCart(item);
    toggleWishlist(item);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      className="min-h-screen pt-36 pb-24 bg-luxury-charcoal text-luxury-white px-6 md:px-12"
    >
      <div className="container mx-auto max-w-6xl">
        <div className="flex items-baseline justify-between mb-16 border-b border-luxury-white/5 pb-8">
          <div>
            <span className="text-[10px] uppercase tracking-[0.4em] text-luxury-gold block mb-2">Curated Desires</span>
            <h1 className="text-4xl md:text-6xl font-serif">Your Wishlist</h1>
          </div>
          <Link to="/" className="text-xs uppercase tracking-widest text-luxury-gray hover:text-luxury-gold transition-colors flex items-center space-x-2">
            <ArrowLeft size={14} />
            <span>Continue Browsing</span>
          </Link>
        </div>

        {wishlist.length === 0 ? (
          <div className="py-24 flex flex-col items-center justify-center text-center space-y-6">
            <p className="text-luxury-gray tracking-wide text-lg">Your curated showroom gallery is empty.</p>
            <Link 
              to="/"
              className="bg-luxury-gold text-luxury-charcoal px-8 py-4 text-xs uppercase tracking-[0.2em] font-bold hover:bg-luxury-white transition-colors"
            >
              Explore Objects
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
            <AnimatePresence>
              {wishlist.map((item) => (
                <motion.div
                  key={item._id}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.5 }}
                  className="group border border-luxury-white/5 bg-luxury-black/20 p-4"
                >
                  <div className="aspect-[4/5] overflow-hidden bg-luxury-black mb-6 relative">
                    <img 
                      src={item.image} 
                      alt={item.name} 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-[1.5s]"
                    />
                    
                    <button
                      onClick={() => toggleWishlist(item)}
                      className="absolute top-4 right-4 p-3 bg-luxury-black/60 rounded-full hover:bg-red-400 hover:text-luxury-white text-luxury-white/60 transition-all duration-300 backdrop-blur-md cursor-pointer"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>

                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="text-xl font-serif">{item.name}</h3>
                      <p className="text-[10px] uppercase tracking-widest text-luxury-gray mt-1">{item.material}</p>
                    </div>
                    <span className="text-lg font-serif text-luxury-gold">{item.price}</span>
                  </div>

                  <button
                    onClick={() => handleMoveToCart(item)}
                    className="w-full bg-luxury-white text-luxury-charcoal py-3.5 text-[10px] uppercase tracking-widest font-bold hover:bg-luxury-gold transition-colors flex items-center justify-center space-x-2 cursor-pointer"
                  >
                    <ShoppingBag size={12} />
                    <span>Move to Cart</span>
                  </button>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}
      </div>
    </motion.div>
  );
};

export default WishlistPage;
