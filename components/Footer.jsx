import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-luxury-black text-luxury-white py-24 px-6 md:px-12 border-t border-luxury-white/5">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-24">
          <div className="col-span-1 md:col-span-2">
            <h2 className="text-4xl font-serif tracking-cinematic mb-8">AURELLE</h2>
            <p className="max-w-md text-luxury-gray text-lg font-light leading-relaxed mb-12">
              Transforming spaces into architectural experiences. Design with intention, live with elegance.
            </p>
            <div className="flex space-x-8">
              {['Instagram', 'Pinterest', 'LinkedIn', 'Vimeo'].map(social => (
                <a key={social} href="#" className="text-xs uppercase tracking-widest text-luxury-gold hover:text-luxury-white transition-colors">
                  {social}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-xs uppercase tracking-[0.3em] text-luxury-white mb-8 font-semibold">The House</h4>
            <ul className="space-y-4">
              {['Collections', 'Spaces', 'Craftsmanship', 'Journal', 'Archive'].map(link => (
                <li key={link}>
                  <a href="#" className="text-sm text-luxury-gray hover:text-luxury-gold transition-colors">{link}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs uppercase tracking-[0.3em] text-luxury-white mb-8 font-semibold">Inquiry</h4>
            <ul className="space-y-4">
              {['Contact Us', 'Showrooms', 'Trade Program', 'FAQ', 'Privacy Policy'].map(link => (
                <li key={link}>
                  <a href="#" className="text-sm text-luxury-gray hover:text-luxury-gold transition-colors">{link}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-12 border-t border-luxury-white/5 flex flex-col md:flex-row justify-between items-center gap-8">
          <p className="text-[10px] uppercase tracking-widest text-luxury-gray/50">
            © 2026 AURELLE LIVING. All Rights Reserved.
          </p>
          <div className="flex items-center space-x-12">
            <p className="text-[10px] uppercase tracking-widest text-luxury-gray/50">Terms & Conditions</p>
            <p className="text-[10px] uppercase tracking-widest text-luxury-gray/50">Sitemap</p>
          </div>
          <button 
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="text-[10px] uppercase tracking-widest text-luxury-gold hover:text-luxury-white transition-colors"
          >
            Back to Top
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
