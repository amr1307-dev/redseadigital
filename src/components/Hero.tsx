import { Canvas } from '@react-three/fiber';
import { motion } from 'motion/react';
import Scene from './Scene';
import { Suspense } from 'react';

export default function Hero() {
  return (
    <section className="relative h-screen w-full flex items-center justify-center overflow-hidden pt-20">
      {/* Background 3D elements */}
      <div className="absolute inset-0 z-0">
        <Canvas camera={{ position: [0, 0, 5], fov: 45 }}>
          <ambientLight intensity={0.5} />
          <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} />
          <pointLight position={[-10, -10, -10]} intensity={0.5} color="#FF3B30" />
          <Suspense fallback={null}>
            <Scene />
          </Suspense>
        </Canvas>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-12 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="md:col-span-7 text-left"
        >
          <div className="inline-block px-4 py-1.5 mb-8 rounded-full bg-brand-primary/10 border border-brand-primary/20 text-brand-primary text-xs font-bold uppercase tracking-widest">
            Premium Web Design Agency
          </div>
          <h1 className="font-display text-[60px] md:text-[84px] leading-[0.95] font-bold tracking-tighter mb-8 drop-shadow-2xl">
            WE SCULPT <br />
            <span className="text-gradient">DIGITAL ARTIFACTS.</span>
          </h1>
          <p className="text-lg md:text-xl text-slate-400 mb-10 leading-relaxed max-w-lg">
            High-end 3D experiences, motion-driven interfaces, and immersive branding for the world's most ambitious companies.
          </p>
          <div className="flex flex-col sm:flex-row items-center gap-8">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="w-full sm:w-auto bg-brand-primary text-white px-10 py-5 rounded-2xl font-bold text-lg shadow-2xl shadow-brand-primary/40 transition-shadow"
            >
              Explore Work
            </motion.button>
            <div className="flex items-center gap-4">
              <div className="flex -space-x-3">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="w-12 h-12 rounded-full border-2 border-brand-dark bg-slate-800 flex items-center justify-center text-xs font-bold ring-1 ring-white/10">
                    {i === 3 ? '+12' : i === 2 ? 'MK' : 'JD'}
                  </div>
                ))}
              </div>
              <span className="text-sm text-slate-500 font-medium">Trusted by 50+ global brands</span>
            </div>
          </div>
        </motion.div>

        {/* Right side teaser floating UI */}
        <div className="hidden md:block md:col-span-5 relative h-[500px]">
          <motion.div 
            animate={{ 
              y: [0, -20, 0],
              rotate: [6, 8, 6]
            }}
            transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
            className="absolute top-10 right-0 w-72 h-96 glass-card rounded-[40px] z-20 overflow-hidden"
          >
             <div className="p-8">
               <div className="w-12 h-12 bg-brand-primary rounded-full mb-6 blur-md opacity-30 animate-pulse"></div>
               <div className="h-4 w-32 bg-white/20 rounded-full mb-4"></div>
               <div className="h-4 w-20 bg-white/10 rounded-full mb-12"></div>
               <div className="grid grid-cols-2 gap-4">
                 <div className="h-20 bg-white/5 rounded-2xl border border-white/5"></div>
                 <div className="h-20 bg-white/5 rounded-2xl border border-white/5"></div>
               </div>
             </div>
             <div className="absolute bottom-0 w-full h-1/3 bg-gradient-to-t from-brand-primary/20 to-transparent"></div>
          </motion.div>
          
          <motion.div 
            animate={{ 
              y: [0, 20, 0],
              rotate: [-12, -10, -12]
            }}
            transition={{ repeat: Infinity, duration: 8, ease: "easeInOut" }}
            className="absolute top-0 right-32 w-64 h-80 glass border border-white/10 rounded-[40px] shadow-xl z-10"
          >
            <div className="p-6 flex flex-col justify-end h-full">
               <div className="h-2 w-full bg-white/20 rounded-full mb-2"></div>
               <div className="h-2 w-2/3 bg-white/10 rounded-full"></div>
            </div>
          </motion.div>

          <div className="absolute bottom-10 left-10 w-32 h-32 bg-brand-primary rounded-full mix-blend-screen filter blur-3xl opacity-40 animate-pulse-slow"></div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div 
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-50"
      >
        <div className="w-[1px] h-12 bg-gradient-to-b from-brand-primary to-transparent" />
        <span className="text-xs uppercase tracking-widest font-medium">Scroll to explore</span>
      </motion.div>
    </section>
  );
}
