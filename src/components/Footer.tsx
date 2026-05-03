import { motion } from 'motion/react';

export default function Footer() {
  return (
    <footer className="pt-32 pb-12 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="glass-card p-12 md:p-24 rounded-[4rem] flex flex-col items-center text-center mb-24">
          <motion.h3 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="font-display text-4xl md:text-[84px] font-bold mb-12 leading-tight tracking-tighter"
          >
            READY TO START YOUR <br />
            <span className="text-brand-primary">DIGITAL JOURNEY?</span>
          </motion.h3>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-brand-primary text-white px-12 py-6 rounded-2xl font-bold text-xl hover:bg-brand-primary/90 hover:shadow-2xl hover:shadow-brand-primary/40 transition-all"
          >
            GET IN TOUCH
          </motion.button>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between gap-8 pt-12 border-t border-gray-900">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-brand-primary rounded-lg" />
            <span className="font-display font-bold text-xl tracking-tight">REDSEA DIGITAL.</span>
          </div>
          
          <div className="flex gap-8 text-sm font-medium text-gray-500 uppercase tracking-widest">
            <a href="#" className="hover:text-white">LinkedIn</a>
            <a href="#" className="hover:text-white">Instagram</a>
            <a href="#" className="hover:text-white">Dribble</a>
            <a href="#" className="hover:text-white">Twitter</a>
          </div>

          <p className="text-gray-500 text-xs">
            © 2026 RedSea Digital Agency. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
