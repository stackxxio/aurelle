import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const Journal = () => {
  const [articles, setArticles] = useState([]);

  useEffect(() => {
    fetch('/api/journal')
      .then(res => res.json())
      .then(data => setArticles(data))
      .catch(err => console.error('Error fetching articles:', err));
  }, []);

  return (
    <section id="journal-section" className="py-24 md:py-40 bg-luxury-black px-6 md:px-12">
      <div className="container mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
          <div className="max-w-xl">
            <motion.span 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              className="text-xs uppercase tracking-[0.4em] text-luxury-gold block mb-6"
            >
              The Journal
            </motion.span>
            <motion.h2 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="text-5xl md:text-7xl font-serif"
            >
              Insights on <span className="italic">Design.</span>
            </motion.h2>
          </div>
          <button className="text-xs uppercase tracking-widest text-luxury-gold border-b border-luxury-gold pb-2 hover:text-luxury-white transition-colors">
            Read All Articles
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-24">
          {articles.map((article, idx) => (
            <motion.div 
              key={article._id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.2 }}
              className="group cursor-pointer"
            >
              <div className="aspect-[16/9] overflow-hidden bg-luxury-charcoal mb-8">
                <img 
                  src={article.image} 
                  alt={article.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000"
                />
              </div>
              <span className="text-[10px] uppercase tracking-widest text-luxury-gold mb-4 block">
                {article.date}
              </span>
              <h3 className="text-3xl font-serif text-luxury-white group-hover:text-luxury-gold transition-colors duration-300">
                {article.title}
              </h3>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Journal;
