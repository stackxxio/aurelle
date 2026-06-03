import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const About = () => {
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 1], [0, -200]);
  const rotate = useTransform(scrollYProgress, [0.3, 0.6], [0, 5]);

  return (
    <section className="bg-luxury-ivory text-luxury-charcoal py-0 overflow-hidden relative">
      <div className="flex flex-col lg:flex-row min-h-screen">
        {/* Visual Content (Left on desktop, top on mobile) */}
        <div className="w-full lg:w-1/2 relative h-[60vh] lg:h-screen overflow-hidden">
          <motion.div 
            style={{ y }}
            className="absolute inset-0"
          >
            <img 
              src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=1200" 
              alt="Craftsmanship" 
              className="w-full h-full object-cover scale-125"
            />
            <div className="absolute inset-0 bg-luxury-walnut/10 mix-blend-multiply" />
          </motion.div>
          
          <motion.div 
            initial={{ x: -100, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="absolute bottom-24 left-12 lg:left-24 z-20"
          >
            <div className="p-8 lg:p-12 bg-luxury-charcoal text-luxury-white backdrop-blur-xl border border-luxury-white/10 max-w-sm">
              <span className="text-[10px] uppercase tracking-[0.5em] text-luxury-gold mb-4 block">Handmade in Italy</span>
              <p className="text-sm font-light leading-relaxed">
                "We don't build furniture. We sculpt the silent moments of everyday life."
              </p>
            </div>
          </motion.div>
        </div>

        {/* Story Content (Right on desktop, bottom on mobile) */}
        <div className="w-full lg:w-1/2 flex items-center justify-center p-8 lg:p-32 bg-luxury-ivory">
          <div className="max-w-2xl">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1.2 }}
            >
              <span className="text-xs uppercase tracking-[0.6em] text-luxury-walnut/50 block mb-12 font-bold italic">
                Our Narrative
              </span>
              <h2 className="text-5xl md:text-8xl font-serif leading-[1] mb-12 text-luxury-charcoal">
                The Silent <br />
                <span className="italic relative">
                  Architecture
                  <motion.span 
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    transition={{ duration: 1.5, delay: 0.5 }}
                    className="absolute -bottom-2 left-0 w-full h-[2px] bg-luxury-walnut/20 origin-left"
                  />
                </span>
              </h2>
              <p className="text-xl md:text-2xl text-luxury-walnut/80 leading-relaxed mb-16 font-light italic">
                Aurelle was founded on a singular premise: that the objects we live with should possess the same permanence and poetic intent as the buildings we inhabit.
              </p>
              
              <div className="space-y-16 mb-20">
                <div className="flex items-start space-x-12">
                  <span className="text-xs font-bold tracking-widest text-luxury-walnut/30 mt-2">01</span>
                  <div>
                    <h4 className="font-serif text-3xl mb-4 italic text-luxury-charcoal">Noble Materials</h4>
                    <p className="text-base text-luxury-walnut/70 leading-relaxed max-w-md">
                      Rare walnut heartwood, vein-matched Carrara marble, and hand-patinated brass form the foundation of our material language.
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-12">
                  <span className="text-xs font-bold tracking-widest text-luxury-walnut/30 mt-2">02</span>
                  <div>
                    <h4 className="font-serif text-3xl mb-4 italic text-luxury-charcoal">Structural Integrity</h4>
                    <p className="text-base text-luxury-walnut/70 leading-relaxed max-w-md">
                      Using traditional joinery perfected over centuries, we ensure each piece is an heirloom for generations.
                    </p>
                  </div>
                </div>
              </div>

              <motion.button 
                whileHover={{ x: 20 }}
                className="group flex items-center space-x-8 text-xs uppercase tracking-[0.4em] font-bold text-luxury-charcoal"
              >
                <span>Read the Manifesto</span>
                <div className="relative w-20 h-[1px] bg-luxury-charcoal overflow-hidden">
                  <motion.div 
                    initial={{ x: '-100%' }}
                    whileHover={{ x: '100%' }}
                    transition={{ duration: 0.8, ease: "easeInOut" }}
                    className="absolute inset-0 bg-luxury-gold"
                  />
                </div>
              </motion.button>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Floating Decorative Element */}
      <motion.div 
        style={{ rotate }}
        className="absolute top-24 right-24 w-64 h-64 border border-luxury-walnut/5 rounded-full pointer-events-none hidden xl:block"
      />
    </section>
  );
};

export default About;
