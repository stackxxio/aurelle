import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Heart, ShoppingCart, ArrowRight } from 'lucide-react';

const ProductCard = ({ product, addToCart, toggleWishlist, isLiked }) => (
  <motion.div 
    whileHover="hover"
    className="group"
  >
    <div className="relative aspect-[4/5] overflow-hidden bg-luxury-black mb-8">
      <motion.img 
        variants={{
          hover: { scale: 1.05 }
        }}
        transition={{ duration: 1, ease: [0.33, 1, 0.68, 1] }}
        src={product.image} 
        alt={product.name} 
        className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-500"
      />
      
      {/* Hover Actions */}
      <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10">
        <div className="flex space-x-4">
          <motion.button 
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => addToCart(product)}
            className="p-4 bg-luxury-white text-luxury-charcoal rounded-full hover:bg-luxury-gold transition-colors cursor-pointer"
          >
            <ShoppingCart size={20} />
          </motion.button>
          <motion.button 
            whileHover={{ scale: 1.15 }}
            whileTap={{ scale: 0.85 }}
            onClick={() => toggleWishlist(product)}
            className="p-4 bg-luxury-white text-luxury-charcoal rounded-full hover:bg-luxury-gold transition-colors cursor-pointer"
          >
            <motion.div
              key={isLiked ? "liked" : "unliked"}
              initial={isLiked ? { scale: 0.8 } : { scale: 1 }}
              animate={{ scale: [1, 1.3, 1] }}
              transition={{ duration: 0.4, ease: "easeOut" }}
            >
              <Heart size={20} className={isLiked ? "fill-luxury-gold text-luxury-gold" : "text-luxury-charcoal"} />
            </motion.div>
          </motion.button>
        </div>
      </div>
      
      {/* Quick View Button */}
      <div className="absolute bottom-0 left-0 w-full p-6 translate-y-full group-hover:translate-y-0 transition-transform duration-500 bg-gradient-to-t from-luxury-black/80 to-transparent">
        <button 
          onClick={() => addToCart(product)}
          className="text-[10px] uppercase tracking-widest text-luxury-white font-bold flex items-center space-x-2 cursor-pointer"
        >
          <span>Purchase Object</span>
          <ArrowRight size={14} />
        </button>
      </div>
    </div>

    <div className="flex justify-between items-start">
      <div>
        <h4 className="text-xl font-serif text-luxury-white mb-1">{product.name}</h4>
        <p className="text-xs uppercase tracking-widest text-luxury-gray">{product.material}</p>
      </div>
      <p className="text-lg font-serif text-luxury-gold">{product.price}</p>
    </div>
  </motion.div>
);

const ProductShowcase = ({ addToCart, toggleWishlist, wishlist }) => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch('/api/products')
      .then(res => res.json())
      .then(data => setProducts(data))
      .catch(err => console.error('Error fetching products:', err));
  }, []);

  return (
    <section id="products-section" className="py-24 md:py-40 bg-luxury-charcoal px-6 md:px-12">
      <div className="container mx-auto">
        <div className="text-center mb-24">
          <motion.span 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-xs uppercase tracking-[0.4em] text-luxury-gold block mb-6"
          >
            New Arrivals
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-serif"
          >
            Objects of <span className="italic">Desire.</span>
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-24">
          {products.map((product) => (
            <ProductCard 
              key={product._id} 
              product={product} 
              addToCart={addToCart}
              toggleWishlist={toggleWishlist}
              isLiked={wishlist.some(item => item._id === product._id)}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductShowcase;
