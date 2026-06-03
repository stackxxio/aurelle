import React from 'react';
import { motion } from 'framer-motion';
import { X, Plus, Minus, ShoppingBag, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const CartDrawer = ({ isOpen, onClose, cart, updateQuantity, removeFromCart }) => {
  const navigate = useNavigate();
  const subtotal = cart.reduce((acc, item) => {
    // Parse price string (e.g. "$4,200" -> 4200)
    const priceNum = parseFloat(item.price.replace(/[^0-9.]/g, '')) || 0;
    return acc + priceNum * item.quantity;
  }, 0);

  const formatPrice = (num) => {
    return '$' + num.toLocaleString(undefined, { minimumFractionDigits: 0, maximumFractionDigits: 0 });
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
            <ShoppingBag size={20} className="text-luxury-gold" />
            <h3 className="text-xl uppercase tracking-widest font-serif text-luxury-white">Your Cart</h3>
            {cart.length > 0 && (
              <span className="text-[10px] bg-luxury-gold/20 text-luxury-gold px-2 py-0.5 rounded-full font-bold">
                {cart.reduce((a, b) => a + b.quantity, 0)}
              </span>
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
        <div className="flex-1 overflow-y-auto p-8 space-y-6">
          {cart.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center space-y-4">
              <ShoppingBag size={48} className="text-luxury-white/10" />
              <p className="text-luxury-gray text-sm tracking-wider">Your showroom selection is empty.</p>
              <button 
                onClick={onClose}
                className="text-xs uppercase tracking-widest text-luxury-gold border-b border-luxury-gold pb-1 hover:text-luxury-white hover:border-luxury-white transition-all"
              >
                Continue Browsing
              </button>
            </div>
          ) : (
            cart.map((item) => (
              <div key={item._id} className="flex space-x-4 pb-6 border-b border-luxury-white/5">
                <img 
                  src={item.image} 
                  alt={item.name} 
                  className="w-20 h-24 object-cover bg-luxury-black border border-luxury-white/5"
                />
                <div className="flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex justify-between items-start">
                      <h4 className="text-base font-serif text-luxury-white">{item.name}</h4>
                      <p className="text-sm font-serif text-luxury-gold ml-2">{item.price}</p>
                    </div>
                    <p className="text-[10px] uppercase tracking-widest text-luxury-gray mt-1">{item.material}</p>
                  </div>
                  
                  <div className="flex justify-between items-center mt-4">
                    <div className="flex items-center space-x-1 border border-luxury-white/10 px-2 py-1 bg-luxury-charcoal/40">
                      <button 
                        onClick={() => updateQuantity(item._id, item.quantity - 1)}
                        className="text-luxury-gray hover:text-luxury-white p-0.5"
                      >
                        <Minus size={12} />
                      </button>
                      <span className="text-xs text-luxury-white px-2 font-mono">{item.quantity}</span>
                      <button 
                        onClick={() => updateQuantity(item._id, item.quantity + 1)}
                        className="text-luxury-gray hover:text-luxury-white p-0.5"
                      >
                        <Plus size={12} />
                      </button>
                    </div>
                    <button 
                      onClick={() => removeFromCart(item._id)}
                      className="text-[10px] uppercase tracking-widest text-red-400/80 hover:text-red-400 transition-colors"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {cart.length > 0 && (
          <div className="p-8 border-t border-luxury-white/5 bg-luxury-black/40 space-y-6">
            <div className="flex justify-between items-baseline">
              <span className="text-xs uppercase tracking-widest text-luxury-gray">Subtotal</span>
              <span className="text-2xl font-serif text-luxury-white">{formatPrice(subtotal)}</span>
            </div>
            <p className="text-[10px] text-luxury-gray italic">Shipping and taxes calculated at checkout.</p>
            
            <button 
              onClick={() => {
                onClose();
                navigate('/checkout');
              }}
              className="w-full bg-luxury-gold text-luxury-charcoal py-4 text-xs uppercase tracking-[0.2em] font-bold hover:bg-luxury-white hover:text-luxury-charcoal transition-all duration-300 flex items-center justify-center space-x-2"
            >
              <span>Proceed to Checkout</span>
              <ArrowRight size={14} />
            </button>
          </div>
        )}
      </motion.div>
    </motion.div>
  );
};

export default CartDrawer;
