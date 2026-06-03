import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const CollectionCard = ({ title, category, image, span, delay }) => (
  <motion.div 
    initial={{ opacity: 0, y: 50 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 1, delay: delay || 0.1, ease: [0.22, 1, 0.36, 1] }}
    whileHover="hover"
    className={`relative overflow-hidden group cursor-pointer ${span || 'col-span-2 md:col-span-1'} min-h-[500px] border border-luxury-white/5`}
  >
    <motion.div
      variants={{
        hover: { scale: 1.05 }
      }}
      transition={{ duration: 2, ease: [0.22, 1, 0.36, 1] }}
      className="absolute inset-0 z-0"
    >
      <img src={image} alt={title} className="w-full h-full object-cover grayscale-[30%] group-hover:grayscale-0 transition-all duration-1000" />
      <div className="absolute inset-0 bg-luxury-charcoal/30 group-hover:bg-luxury-charcoal/10 transition-colors duration-1000" />
      <div className="absolute inset-0 bg-gradient-to-t from-luxury-charcoal via-transparent to-transparent opacity-60" />
    </motion.div>

    <div className="absolute inset-0 p-12 flex flex-col justify-end z-10">
      <motion.span 
        variants={{
          hover: { x: 10 }
        }}
        className="text-[10px] uppercase tracking-[0.4em] text-luxury-gold mb-4 block"
      >
        {category}
      </motion.span>
      <h3 className="text-4xl font-serif text-luxury-white mb-8 max-w-[200px] leading-tight">
        {title}
      </h3>
      
      <motion.div 
        variants={{
          hover: { width: '100px', opacity: 1 }
        }}
        initial={{ width: '40px', opacity: 0.7 }}
        className="h-[1px] bg-luxury-gold mb-4"
      />
      
      <div className="flex items-center space-x-6 opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500 delay-100">
        <span className="text-[10px] uppercase tracking-[0.2em] text-luxury-white font-bold">Discover</span>
        <div className="w-12 h-[1px] bg-luxury-white/30" />
      </div>
    </div>
    
    {/* Corner Accent */}
    <div className="absolute top-0 right-0 p-6 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
      <div className="w-8 h-8 border-t border-r border-luxury-gold/50" />
    </div>
  </motion.div>
);

const Collections = () => {
  const [collections, setCollections] = useState([]);

  useEffect(() => {
    fetch('/api/collections')
      .then(res => res.json())
      .then(data => setCollections(data))
      .catch(err => console.error('Error fetching collections:', err));
  }, []);

  return (
    <section id="collections-section" className="py-32 md:py-56 bg-luxury-charcoal px-6 md:px-12 relative overflow-hidden">
      {/* Background Accent Text */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 -translate-x-1/4 pointer-events-none opacity-[0.02] select-none">
        <span className="text-[30rem] font-serif italic text-luxury-white whitespace-nowrap">Archives</span>
      </div>

      <div className="container mx-auto relative z-10">
        <div className="max-w-3xl mb-32">
          <motion.span 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="text-xs uppercase tracking-[0.5em] text-luxury-gold block mb-8"
          >
            Curated Collections
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
            className="text-5xl md:text-8xl font-serif text-luxury-white leading-[1.1]"
          >
            Refining the <br />
            <span className="italic">Essence of Space.</span>
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12">
          {collections.map((col) => (
            <CollectionCard key={col._id} {...col} />
          ))}
        </div>
        
        <div className="mt-32 flex justify-center">
          <motion.button 
            whileHover={{ scale: 1.05 }}
            className="group flex flex-col items-center space-y-4"
          >
            <span className="text-[10px] uppercase tracking-[0.4em] text-luxury-gold">View Full Archive</span>
            <div className="w-[1px] h-20 bg-gradient-to-b from-luxury-gold to-transparent group-hover:h-32 transition-all duration-700" />
          </motion.button>
        </div>
      </div>
    </section>
  );
};

export default Collections;
