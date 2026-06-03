import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Trash2, ArrowRight, ArrowLeft } from 'lucide-react';

const CartPage = ({ cart, updateQuantity, removeFromCart }) => {
  const subtotal = cart.reduce((acc, item) => {
    const numericPrice = parseFloat(item.price.replace(/[^0-9.]/g, ''));
    return acc + (numericPrice * item.quantity);
  }, 0);

  const formattedSubtotal = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0
  }).format(subtotal);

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
            <span className="text-[10px] uppercase tracking-[0.4em] text-luxury-gold block mb-2">Showroom Bag</span>
            <h1 className="text-4xl md:text-6xl font-serif">Your Cart</h1>
          </div>
          <Link to="/" className="text-xs uppercase tracking-widest text-luxury-gray hover:text-luxury-gold transition-colors flex items-center space-x-2">
            <ArrowLeft size={14} />
            <span>Continue Browsing</span>
          </Link>
        </div>

        {cart.length === 0 ? (
          <div className="py-24 flex flex-col items-center justify-center text-center space-y-6">
            <p className="text-luxury-gray tracking-wide text-lg">Your custom selection is currently empty.</p>
            <Link 
              to="/"
              className="bg-luxury-gold text-luxury-charcoal px-8 py-4 text-xs uppercase tracking-[0.2em] font-bold hover:bg-luxury-white transition-colors"
            >
              Explore Objects
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
            {/* Cart Items List */}
            <div className="lg:col-span-2 space-y-8">
              {cart.map((item) => {
                const numericSinglePrice = parseFloat(item.price.replace(/[^0-9.]/g, ''));
                const formattedItemTotal = new Intl.NumberFormat('en-US', {
                  style: 'currency',
                  currency: 'USD',
                  maximumFractionDigits: 0
                }).format(numericSinglePrice * item.quantity);

                return (
                  <div key={item._id} className="flex flex-col md:flex-row space-y-4 md:space-y-0 md:space-x-8 pb-8 border-b border-luxury-white/5 group">
                    {/* Image frame */}
                    <div className="w-full md:w-32 aspect-[4/5] md:aspect-square overflow-hidden bg-luxury-black border border-luxury-white/5 flex-shrink-0">
                      <img 
                        src={item.image} 
                        alt={item.name} 
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                      />
                    </div>

                    {/* Details Column */}
                    <div className="flex-1 flex flex-col justify-between">
                      <div className="flex justify-between items-start">
                        <div>
                          <h3 className="text-2xl font-serif group-hover:text-luxury-gold transition-colors">{item.name}</h3>
                          <p className="text-xs uppercase tracking-widest text-luxury-gray mt-1">{item.material}</p>
                        </div>
                        <p className="text-xl font-serif text-luxury-gold">{item.price}</p>
                      </div>

                      {/* Controls Row */}
                      <div className="flex justify-between items-center mt-6">
                        <div className="flex items-center space-x-4 border border-luxury-white/10 rounded-full px-4 py-2 bg-luxury-black/20">
                          <button 
                            onClick={() => updateQuantity(item._id, item.quantity - 1)}
                            className="text-luxury-white/60 hover:text-luxury-gold text-sm px-1 cursor-pointer"
                          >
                            —
                          </button>
                          <span className="text-xs font-mono font-bold tracking-widest min-w-[20px] text-center">
                            {item.quantity}
                          </span>
                          <button 
                            onClick={() => updateQuantity(item._id, item.quantity + 1)}
                            className="text-luxury-white/60 hover:text-luxury-gold text-sm px-1 cursor-pointer"
                          >
                            +
                          </button>
                        </div>

                        <div className="flex items-center space-x-6">
                          <span className="text-base font-serif text-luxury-white/80">{formattedItemTotal}</span>
                          <button 
                            onClick={() => removeFromCart(item._id)}
                            className="text-luxury-gray hover:text-red-400 transition-colors p-1"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Summary column */}
            <div className="bg-luxury-black/40 border border-luxury-white/5 p-8 self-start">
              <h2 className="text-xl uppercase tracking-widest font-serif mb-6 pb-4 border-b border-luxury-white/5">Summary</h2>
              <div className="space-y-4 mb-8">
                <div className="flex justify-between text-sm">
                  <span className="text-luxury-gray">Design Consultation</span>
                  <span className="text-luxury-gold uppercase tracking-widest text-xs font-bold">Complimentary</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-luxury-gray">Premium Shipping</span>
                  <span className="text-luxury-gold uppercase tracking-widest text-xs font-bold">Complimentary</span>
                </div>
                <div className="border-t border-luxury-white/5 pt-4 flex justify-between items-baseline mt-6">
                  <span className="text-base font-serif">Estimated Total</span>
                  <span className="text-2xl font-serif text-luxury-gold">{formattedSubtotal}</span>
                </div>
              </div>

              <Link 
                to="/checkout"
                className="w-full bg-luxury-gold text-luxury-charcoal py-4 text-xs uppercase tracking-[0.2em] font-bold hover:bg-luxury-white transition-all duration-300 flex items-center justify-center space-x-2"
              >
                <span>Proceed to Checkout</span>
                <ArrowRight size={14} />
              </Link>
              
              <p className="text-[10px] text-luxury-gray/40 text-center mt-6 uppercase tracking-wider leading-relaxed">
                Prices and availability are not guaranteed until purchase completion is approved.
              </p>
            </div>
          </div>
        )}
      </div>
    </motion.div>
  );
};

export default CartPage;
