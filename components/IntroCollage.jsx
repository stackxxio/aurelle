import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const IntroCollage = ({ onComplete }) => {
  const [stage, setStage] = useState(0);

  useEffect(() => {
    // Stage 0: Scattered parts flying in and loading (0s to 1.8s)
    // Stage 1: Aligning into a beautiful, overlapping editorial grid (1.8s to 3.5s)
    // Stage 2: Logo and text letter-by-letter reveal (3.5s to 4.8s)
    // Stage 3: Dynamic scaling zoom & wipe out (4.8s onwards)
    
    const timers = [
      setTimeout(() => setStage(1), 1800),
      setTimeout(() => setStage(2), 3500),
      setTimeout(() => setStage(3), 4850),
      setTimeout(() => onComplete(), 5600)
    ];

    return () => timers.forEach(clearTimeout);
  }, [onComplete]);

  // Luxury textures and furniture detail photos for the collage
  const tiles = [
    {
      id: 'marble',
      num: '01',
      title: 'Carrara Plinth',
      image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&q=80&w=600',
      stage0: { x: -350, y: -200, rotate: -20, scale: 0.7, opacity: 0 },
      stage1: { x: -140, y: -110, rotate: -4, scale: 0.95, opacity: 0.8 },
      stage2: { x: -110, y: -90, rotate: 0, scale: 1, opacity: 1 },
      dimensions: 'w-44 h-56'
    },
    {
      id: 'oak',
      num: '02',
      title: 'Fluted Oak',
      image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&q=80&w=600',
      stage0: { x: 380, y: -150, rotate: 25, scale: 0.6, opacity: 0 },
      stage1: { x: 130, y: -130, rotate: 8, scale: 0.9, opacity: 0.85 },
      stage2: { x: 110, y: -100, rotate: 0, scale: 1, opacity: 1 },
      dimensions: 'w-40 h-48'
    },
    {
      id: 'leather',
      num: '03',
      title: 'Nubuck Tan',
      image: 'https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&q=80&w=600',
      stage0: { x: -400, y: 180, rotate: -35, scale: 0.8, opacity: 0 },
      stage1: { x: -150, y: 120, rotate: -8, scale: 0.95, opacity: 0.9 },
      stage2: { x: -120, y: 90, rotate: 0, scale: 1, opacity: 1 },
      dimensions: 'w-48 h-40'
    },
    {
      id: 'brass-joint',
      num: '04',
      title: 'Tension Pivot',
      image: 'https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&q=80&w=600',
      stage0: { x: 420, y: 220, rotate: 45, scale: 0.5, opacity: 0 },
      stage1: { x: 160, y: 110, rotate: 12, scale: 0.9, opacity: 0.8 },
      stage2: { x: 130, y: 80, rotate: 0, scale: 1, opacity: 1 },
      dimensions: 'w-36 h-44'
    },
    {
      id: 'sculpture-core',
      num: '05',
      title: 'Aurelle Frame',
      image: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&q=80&w=800',
      stage0: { x: 0, y: 350, rotate: 0, scale: 0.8, opacity: 0 },
      stage1: { x: 0, y: 10, rotate: 0, scale: 0.95, opacity: 0.95 },
      stage2: { x: 0, y: 0, rotate: 0, scale: 1, opacity: 1 },
      dimensions: 'w-60 h-64 z-10 shadow-2xl'
    }
  ];

  const logoLetters = ['A', 'U', 'R', 'E', 'L', 'L', 'E'];

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 1.1, ease: [0.76, 0, 0.24, 1] }}
      className="fixed inset-0 bg-luxury-charcoal z-[9999] flex flex-col items-center justify-center overflow-hidden select-none"
    >
      {/* Texture grain overlay */}
      <div className="grain-overlay opacity-[0.05]" />

      {/* Assembly Grid Guidelines */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-[0.03]">
        <div className="w-full h-[1px] bg-luxury-gold" />
        <div className="h-full w-[1px] bg-luxury-gold absolute" />
        <div className="absolute w-[600px] h-[600px] border border-dashed border-luxury-gold" />
        <div className="absolute w-[800px] h-[800px] border border-dashed border-luxury-gold" />
      </div>

      {/* Assembling Editorial Layout Container */}
      <div className="relative w-full max-w-xl aspect-square flex items-center justify-center">
        {tiles.map((tile) => {
          let animateState = tile.stage0;
          if (stage === 1) animateState = tile.stage1;
          if (stage >= 2) animateState = tile.stage2;

          return (
            <motion.div
              key={tile.id}
              initial={tile.stage0}
              animate={animateState}
              transition={{
                type: 'spring',
                stiffness: stage === 1 ? 75 : 120,
                damping: stage === 1 ? 15 : 20,
                mass: 1.1
              }}
              className={`absolute pointer-events-none ${tile.dimensions} border border-luxury-white/10 p-2 bg-luxury-black/80 backdrop-blur-md overflow-hidden`}
            >
              {/* Internal Image Frame */}
              <div className="relative w-full h-full overflow-hidden group">
                <img 
                  src={tile.image} 
                  alt={tile.title} 
                  className="w-full h-full object-cover grayscale opacity-70 transition-all duration-1000"
                />
                
                {/* Thin gold border frame */}
                <div className="absolute inset-0 border border-luxury-gold/20" />
                
                {/* Technical dimension markers */}
                <div className="absolute top-2 left-2 flex justify-between items-center w-[90%] font-mono text-[7px] text-luxury-gold/60">
                  <span>{tile.num}</span>
                  <span>{tile.title}</span>
                </div>
              </div>
            </motion.div>
          );
        })}

        {/* Floating crosshairs */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: stage === 1 ? 0.2 : 0 }}
          className="absolute inset-0 flex items-center justify-center pointer-events-none"
        >
          <div className="w-[10%] h-[1px] bg-luxury-gold absolute left-1/4" />
          <div className="w-[10%] h-[1px] bg-luxury-gold absolute right-1/4" />
          <div className="h-[10%] w-[1px] bg-luxury-gold absolute top-1/4" />
          <div className="h-[10%] w-[1px] bg-luxury-gold absolute bottom-1/4" />
        </motion.div>
      </div>

      {/* Typography Reveal Overlay */}
      <div className="absolute bottom-16 flex flex-col items-center">
        <div className="flex space-x-3 mb-2">
          {logoLetters.map((char, index) => (
            <div key={index} className="overflow-hidden h-10 w-6 flex items-center justify-center">
              <motion.span
                initial={{ y: 50 }}
                animate={{ y: stage >= 2 ? 0 : 50 }}
                transition={{
                  duration: 0.9,
                  delay: index * 0.08,
                  ease: [0.22, 1, 0.36, 1]
                }}
                className="text-2xl md:text-3xl font-serif text-luxury-white tracking-[0.2em]"
              >
                {char}
              </motion.span>
            </div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: stage >= 2 ? 0.4 : 0 }}
          transition={{ duration: 1 }}
          className="h-[1px] w-12 bg-luxury-gold"
        />

        <div className="overflow-hidden h-6 mt-3">
          <motion.span
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: stage >= 2 ? 0 : 20, opacity: stage >= 2 ? 0.7 : 0 }}
            transition={{ duration: 1, delay: 0.6 }}
            className="text-[8px] uppercase tracking-[0.6em] text-luxury-gold block"
          >
            Living Architecture
          </motion.span>
        </div>
      </div>

      {/* Skip Button */}
      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: stage < 2 ? 0.4 : 0 }}
        whileHover={{ opacity: 0.9 }}
        onClick={onComplete}
        className="absolute top-12 right-12 text-[9px] uppercase tracking-[0.3em] text-luxury-white/80 border border-luxury-white/20 px-4 py-2 hover:border-luxury-gold hover:text-luxury-gold transition-colors cursor-pointer"
      >
        Skip Collage
      </motion.button>
    </motion.div>
  );
};

export default IntroCollage;
