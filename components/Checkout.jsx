import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, CheckCircle2, ChevronRight, CreditCard, ShieldCheck } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Checkout = ({ cart, clearCart }) => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    address: '',
    city: '',
    zip: '',
    cardName: '',
    cardNumber: '',
    expiry: '',
    cvv: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [orderId, setOrderId] = useState('');

  const subtotal = cart.reduce((acc, item) => {
    const priceNum = parseFloat(item.price.replace(/[^0-9.]/g, '')) || 0;
    return acc + priceNum * item.quantity;
  }, 0);

  const formatPrice = (num) => {
    return '$' + num.toLocaleString(undefined, { minimumFractionDigits: 0, maximumFractionDigits: 0 });
  };

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (cart.length === 0) return;

    setIsSubmitting(true);
    
    // Prepare items list
    const items = cart.map(item => ({
      productId: item._id,
      name: item.name,
      price: item.price,
      quantity: item.quantity
    }));

    const orderData = {
      customerName: formData.name,
      customerEmail: formData.email,
      customerAddress: `${formData.address}, ${formData.city}, ${formData.zip}`,
      items,
      total: formatPrice(subtotal)
    };

    try {
      const response = await fetch('/api/orders', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(orderData)
      });

      if (response.ok) {
        const data = await response.json();
        setOrderId(data._id);
        setIsSuccess(true);
        clearCart();
      } else {
        console.error('Failed to submit order');
        alert('There was a problem placing your order. Please try again.');
      }
    } catch (error) {
      console.error('Checkout error:', error);
      alert('Network error. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSuccess) {
    return (
      <section className="min-h-screen bg-luxury-charcoal py-32 px-6 flex items-center justify-center relative overflow-hidden">
        <div className="grain-overlay" />
        
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-xl w-full text-center glass border border-luxury-gold/20 p-12 md:p-16 space-y-8 z-10"
        >
          <div className="flex justify-center">
            <motion.div 
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.3, type: 'spring', stiffness: 200, damping: 15 }}
              className="p-4 bg-luxury-gold/10 rounded-full border border-luxury-gold/30"
            >
              <CheckCircle2 size={48} className="text-luxury-gold" />
            </motion.div>
          </div>
          
          <div className="space-y-4">
            <span className="text-xs uppercase tracking-[0.5em] text-luxury-gold font-bold">Transaction Complete</span>
            <h2 className="text-4xl md:text-5xl font-serif text-luxury-white">Your Order is Placed</h2>
            <p className="text-luxury-gray text-sm leading-relaxed max-w-md mx-auto">
              Thank you for choosing Aurelle. We are preparing your objects of architectural beauty. A confirmation details package has been sent to your email.
            </p>
          </div>

          <div className="py-4 border-t border-b border-luxury-white/5 font-mono text-[11px] text-luxury-gray">
            ORDER REFERENCE: <span className="text-luxury-white font-bold">{orderId}</span>
          </div>

          <button 
            onClick={() => navigate('/')}
            className="w-full bg-luxury-gold text-luxury-charcoal py-4 text-xs uppercase tracking-[0.2em] font-bold hover:bg-luxury-white hover:text-luxury-charcoal transition-all duration-300"
          >
            Return to Gallery
          </button>
        </motion.div>
      </section>
    );
  }

  return (
    <section className="min-h-screen bg-luxury-charcoal py-32 px-6 md:px-12 relative overflow-hidden">
      <div className="grain-overlay" />
      
      <div className="container mx-auto max-w-6xl relative z-10">
        {/* Back Button */}
        <button 
          onClick={() => navigate('/')}
          className="flex items-center space-x-2 text-luxury-gray hover:text-luxury-gold transition-colors mb-12 group text-xs uppercase tracking-widest"
        >
          <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
          <span>Back to Gallery</span>
        </button>

        <h2 className="text-4xl md:text-6xl font-serif mb-16">
          Showroom <span className="italic">Checkout.</span>
        </h2>

        {cart.length === 0 ? (
          <div className="glass border border-luxury-white/5 p-12 text-center space-y-6">
            <p className="text-luxury-gray">You have no items in your cart to check out.</p>
            <button 
              onClick={() => navigate('/')}
              className="bg-luxury-gold text-luxury-charcoal px-8 py-4 text-xs uppercase tracking-widest font-bold hover:bg-luxury-white transition-colors"
            >
              Discover Collections
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
            {/* Form Column */}
            <form onSubmit={handleSubmit} className="lg:col-span-7 space-y-10">
              {/* Shipping Section */}
              <div className="space-y-6">
                <div className="flex items-center space-x-3 pb-4 border-b border-luxury-white/5">
                  <span className="font-mono text-xs text-luxury-gold">01/</span>
                  <h3 className="text-lg uppercase tracking-widest font-serif">Shipping Details</h3>
                </div>
                
                <div className="space-y-4">
                  <div>
                    <label className="block text-[10px] uppercase tracking-widest text-luxury-gray mb-2">Full Name</label>
                    <input 
                      type="text" 
                      name="name" 
                      required 
                      value={formData.name} 
                      onChange={handleInputChange}
                      className="w-full bg-luxury-black/40 border border-luxury-white/10 px-4 py-3 text-sm text-luxury-white focus:outline-none focus:border-luxury-gold transition-colors" 
                      placeholder="Alexander Aurelle"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] uppercase tracking-widest text-luxury-gray mb-2">Email Address</label>
                    <input 
                      type="email" 
                      name="email" 
                      required 
                      value={formData.email} 
                      onChange={handleInputChange}
                      className="w-full bg-luxury-black/40 border border-luxury-white/10 px-4 py-3 text-sm text-luxury-white focus:outline-none focus:border-luxury-gold transition-colors" 
                      placeholder="alexander@example.com"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] uppercase tracking-widest text-luxury-gray mb-2">Address</label>
                    <input 
                      type="text" 
                      name="address" 
                      required 
                      value={formData.address} 
                      onChange={handleInputChange}
                      className="w-full bg-luxury-black/40 border border-luxury-white/10 px-4 py-3 text-sm text-luxury-white focus:outline-none focus:border-luxury-gold transition-colors" 
                      placeholder="123 Luxury Way"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] uppercase tracking-widest text-luxury-gray mb-2">City</label>
                      <input 
                        type="text" 
                        name="city" 
                        required 
                        value={formData.city} 
                        onChange={handleInputChange}
                        className="w-full bg-luxury-black/40 border border-luxury-white/10 px-4 py-3 text-sm text-luxury-white focus:outline-none focus:border-luxury-gold transition-colors" 
                        placeholder="Milan"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] uppercase tracking-widest text-luxury-gray mb-2">Zip Code</label>
                      <input 
                        type="text" 
                        name="zip" 
                        required 
                        value={formData.zip} 
                        onChange={handleInputChange}
                        className="w-full bg-luxury-black/40 border border-luxury-white/10 px-4 py-3 text-sm text-luxury-white focus:outline-none focus:border-luxury-gold transition-colors" 
                        placeholder="20121"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Payment Section */}
              <div className="space-y-6">
                <div className="flex items-center space-x-3 pb-4 border-b border-luxury-white/5">
                  <span className="font-mono text-xs text-luxury-gold">02/</span>
                  <h3 className="text-lg uppercase tracking-widest font-serif">Payment Information</h3>
                </div>

                <div className="bg-luxury-black/20 border border-luxury-white/5 p-6 flex items-start space-x-4 mb-4">
                  <CreditCard className="text-luxury-gold mt-1" size={20} />
                  <div className="space-y-1">
                    <p className="text-xs font-bold text-luxury-white uppercase tracking-wider">Showroom Direct Card Checkout</p>
                    <p className="text-[10px] text-luxury-gray leading-relaxed">Secure, encrypted connection powered by client-side verification.</p>
                  </div>
                </div>
                
                <div className="space-y-4">
                  <div>
                    <label className="block text-[10px] uppercase tracking-widest text-luxury-gray mb-2">Name on Card</label>
                    <input 
                      type="text" 
                      name="cardName" 
                      required 
                      value={formData.cardName} 
                      onChange={handleInputChange}
                      className="w-full bg-luxury-black/40 border border-luxury-white/10 px-4 py-3 text-sm text-luxury-white focus:outline-none focus:border-luxury-gold transition-colors" 
                      placeholder="Alexander Aurelle"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] uppercase tracking-widest text-luxury-gray mb-2">Card Number</label>
                    <input 
                      type="text" 
                      name="cardNumber" 
                      required 
                      value={formData.cardNumber} 
                      onChange={handleInputChange}
                      className="w-full bg-luxury-black/40 border border-luxury-white/10 px-4 py-3 text-sm text-luxury-white focus:outline-none focus:border-luxury-gold transition-colors" 
                      placeholder="0000 0000 0000 0000"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] uppercase tracking-widest text-luxury-gray mb-2">Expiry Date</label>
                      <input 
                        type="text" 
                        name="expiry" 
                        required 
                        value={formData.expiry} 
                        onChange={handleInputChange}
                        className="w-full bg-luxury-black/40 border border-luxury-white/10 px-4 py-3 text-sm text-luxury-white focus:outline-none focus:border-luxury-gold transition-colors" 
                        placeholder="MM/YY"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] uppercase tracking-widest text-luxury-gray mb-2">CVV</label>
                      <input 
                        type="password" 
                        name="cvv" 
                        maxLength="4"
                        required 
                        value={formData.cvv} 
                        onChange={handleInputChange}
                        className="w-full bg-luxury-black/40 border border-luxury-white/10 px-4 py-3 text-sm text-luxury-white focus:outline-none focus:border-luxury-gold transition-colors" 
                        placeholder="000"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Submit */}
              <button 
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-luxury-gold text-luxury-charcoal py-4 text-xs uppercase tracking-[0.2em] font-bold hover:bg-luxury-white hover:text-luxury-charcoal transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-3"
              >
                {isSubmitting ? (
                  <span>Securing Order...</span>
                ) : (
                  <>
                    <span>Submit Showroom Order ({formatPrice(subtotal)})</span>
                    <ChevronRight size={14} />
                  </>
                )}
              </button>

              <div className="flex items-center justify-center space-x-2 text-[10px] text-luxury-gray">
                <ShieldCheck size={14} className="text-luxury-gold" />
                <span className="uppercase tracking-wider">Your personal details are secured by end-to-end encryption</span>
              </div>
            </form>

            {/* Cart Summary Column */}
            <div className="lg:col-span-5">
              <div className="glass border border-luxury-white/5 p-8 sticky top-32 space-y-8">
                <h3 className="text-lg uppercase tracking-widest font-serif pb-4 border-b border-luxury-white/5">Order Summary</h3>
                
                <div className="divide-y divide-luxury-white/5 max-h-[300px] overflow-y-auto pr-2 space-y-4">
                  {cart.map((item) => (
                    <div key={item._id} className="flex space-x-4 pt-4 first:pt-0">
                      <img 
                        src={item.image} 
                        alt={item.name} 
                        className="w-16 h-20 object-cover bg-luxury-black border border-luxury-white/5"
                      />
                      <div className="flex-grow flex flex-col justify-between">
                        <div>
                          <div className="flex justify-between items-start">
                            <h4 className="text-sm font-serif text-luxury-white">{item.name}</h4>
                            <p className="text-sm font-serif text-luxury-gold">{item.price}</p>
                          </div>
                          <p className="text-[9px] uppercase tracking-widest text-luxury-gray mt-1">{item.material}</p>
                        </div>
                        <span className="text-[10px] font-mono text-luxury-gray">QTY: {item.quantity}</span>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="space-y-4 pt-6 border-t border-luxury-white/5 text-xs">
                  <div className="flex justify-between">
                    <span className="text-luxury-gray uppercase tracking-wider">Shipping</span>
                    <span className="text-luxury-white uppercase tracking-wider">Complimentary</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-luxury-gray uppercase tracking-wider">Duties & Taxes</span>
                    <span className="text-luxury-white uppercase tracking-wider">Included</span>
                  </div>
                  <div className="flex justify-between items-baseline pt-4 border-t border-luxury-white/5">
                    <span className="text-sm uppercase tracking-widest text-luxury-gray">Total</span>
                    <span className="text-2xl font-serif text-luxury-white">{formatPrice(subtotal)}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default Checkout;
