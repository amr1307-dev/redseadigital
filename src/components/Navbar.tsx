import { motion } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import { cn } from '../lib/utils';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: 'Work', href: '#work' },
    { name: 'Services', href: '#services' },
    { name: 'Process', href: '#process' },
    { name: 'About', href: '#about' },
  ];

  return (
    <nav className="fixed top-0 left-0 w-full z-50 px-12 py-8 flex items-center justify-between pointer-events-none">
      <div className="flex items-center gap-2 pointer-events-auto">
        <motion.div 
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          className="w-10 h-10 bg-gradient-to-tr from-brand-primary to-orange-400 rounded-xl flex items-center justify-center shadow-lg shadow-brand-primary/20"
        >
          <span className="font-bold text-xl text-white">R</span>
        </motion.div>
        <span className="text-xl font-bold tracking-tight uppercase whitespace-nowrap hidden sm:block">
          RedSea<span className="text-brand-primary">Digital</span>
        </span>
      </div>

      <div className="hidden md:flex items-center gap-10 glass px-8 py-3 rounded-full pointer-events-auto">
        {navLinks.map((link, idx) => (
          <motion.a
            key={link.name}
            href={link.href}
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            className="text-sm font-medium text-slate-400 hover:text-white transition-colors"
          >
            {link.name}
          </motion.a>
        ))}
      </div>

      <motion.button
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        className="px-6 py-2.5 glass rounded-full text-sm font-semibold hover:bg-white/10 transition-all pointer-events-auto"
      >
        Start a Project
      </motion.button>

        <button className="md:hidden pointer-events-auto" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X /> : <Menu />}
        </button>

      {/* Mobile Menu */}
      {isOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden mt-4 glass rounded-3xl p-6 flex flex-col gap-4 pointer-events-auto"
        >
          {navLinks.map((link) => (
            <a key={link.name} href={link.href} className="text-lg font-display text-slate-300 hover:text-white" onClick={() => setIsOpen(false)}>
              {link.name}
            </a>
          ))}
          <button className="bg-brand-primary text-white w-full py-4 rounded-xl font-bold hover:bg-brand-primary/90 transition-colors">
            START A PROJECT
          </button>
        </motion.div>
      )}
    </nav>
  );
}
