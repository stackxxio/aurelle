import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import MagneticButton from './MagneticButton';

const Hero = () => {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 250]);
  const y2 = useTransform(scrollY, [0, 500], [0, -100]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);
  const scale = useTransform(scrollY, [0, 500], [1.1, 1.3]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
        delayChildren: 0.5
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 1.2, ease: [0.22, 1, 0.36, 1] }
    }
  };

  return (
    <section className="relative h-screen w-full overflow-hidden flex items-center justify-center bg-luxury-charcoal">
      {/* Layered Background Parallax */}
      <motion.div 
        style={{ y: y1, scale }}
        className="absolute inset-0 z-0"
      >
        <div className="absolute inset-0 bg-gradient-to-b from-luxury-charcoal/60 via-transparent to-luxury-charcoal/90 z-10" />
        <img 
          src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&q=80&w=2000" 
          alt="Luxury Interior" 
          className="w-full h-full object-cover"
        />
      </motion.div>

      {/* Floating Light Rays Effect */}
      <div className="absolute inset-0 z-10 pointer-events-none opacity-30">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-luxury-gold/10 rounded-full blur-[150px] animate-pulse" />
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-luxury-gold/5 rounded-full blur-[200px]" />
      </div>

      {/* Content */}
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        style={{ opacity, y: y2 }}
        className="container mx-auto px-6 relative z-20 text-center"
      >
        <motion.span 
          variants={itemVariants}
          className="inline-block text-[10px] md:text-xs uppercase tracking-[0.8em] text-luxury-gold mb-8 font-semibold"
        >
          A Legacy of Craftsmanship
        </motion.span>
        
        <div className="overflow-hidden mb-12">
          <motion.h1 
            variants={itemVariants}
            className="text-6xl md:text-[10rem] font-serif text-luxury-white leading-[0.9] flex flex-col items-center"
          >
            <span className="relative">
              Furniture
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: '100%' }}
                transition={{ duration: 1.5, delay: 1 }}
                className="absolute -bottom-2 left-0 h-[1px] bg-luxury-gold/30"
              />
            </span>
            <span className="italic text-luxury-gold/90 mt-4">As Architecture.</span>
          </motion.h1>
        </div>

        <motion.p 
          variants={itemVariants}
          className="max-w-2xl mx-auto text-luxury-gray/80 text-lg md:text-xl font-light leading-relaxed mb-16 tracking-wide"
        >
          We translate architectural precision into the intimate scale of the home. 
          Pieces designed not just to occupy space, but to define it.
        </motion.p>
        
        <motion.div 
          variants={itemVariants}
          className="flex flex-col md:flex-row items-center justify-center gap-8"
        >
          <MagneticButton>
            <button className="group relative px-12 py-6 overflow-hidden">
              <div className="absolute inset-0 bg-luxury-gold translate-y-[101%] group-hover:translate-y-0 transition-transform duration-500 ease-[0.22, 1, 0.36, 1]" />
              <span className="relative z-10 text-xs uppercase tracking-[0.3em] text-luxury-gold group-hover:text-luxury-charcoal font-bold transition-colors duration-500">
                The Collection
              </span>
              <div className="absolute inset-0 border border-luxury-gold/50" />
            </button>
          </MagneticButton>

          <MagneticButton>
            <button className="group text-xs uppercase tracking-[0.3em] text-luxury-white/60 hover:text-luxury-white transition-all duration-500 flex items-center space-x-4">
              <span>Book an Atelier Visit</span>
              <div className="w-8 h-[1px] bg-luxury-white/20 group-hover:w-16 group-hover:bg-luxury-gold transition-all duration-500" />
            </button>
          </MagneticButton>
        </motion.div>
      </motion.div>

      {/* Decorative Lines */}
      <div className="absolute left-12 top-0 bottom-0 w-[1px] bg-luxury-white/5 hidden xl:block" />
      <div className="absolute right-12 top-0 bottom-0 w-[1px] bg-luxury-white/5 hidden xl:block" />
    </section>
  );
};

export default Hero;
