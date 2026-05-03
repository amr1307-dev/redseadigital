import { motion } from 'motion/react';

const projects = [
  {
    title: "Celestial AI",
    category: "Web Design / AI Portfolio",
    img: "https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?auto=format&fit=crop&q=80&w=1000",
    color: "from-blue-600/20 to-purple-600/20"
  },
  {
    title: "Vortex Fintech",
    category: "App Design / FinTech",
    img: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=1000",
    color: "from-emerald-600/20 to-cyan-600/20"
  }
];

export default function Work() {
  return (
    <section id="work" className="py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-20">
          <h3 className="font-display text-4xl md:text-6xl font-bold">LATEST <span className="text-gray-500 italic">PROJECTS</span></h3>
          <motion.button 
            whileHover={{ scale: 1.02 }}
            className="hidden md:block underline underline-offset-8 font-bold uppercase tracking-widest text-sm hover:text-brand-primary"
          >
            See all cases
          </motion.button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {projects.map((project, idx) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: idx * 0.2 }}
              className="group cursor-pointer"
            >
              <div className="relative aspect-[16/10] overflow-hidden rounded-[3rem] mb-8 bg-gray-900 border border-white/5">
                <motion.img 
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.8 }}
                  src={project.img} 
                  alt={project.title}
                  className="w-full h-full object-cover opacity-60 mix-blend-luminosity group-hover:mix-blend-normal group-hover:opacity-100 transition-all duration-700"
                />
                <div className={`absolute inset-0 bg-gradient-to-br ${project.color} opacity-0 group-hover:opacity-100 transition-opacity duration-700`} />
                <div className="absolute top-8 right-8 w-12 h-12 glass-card rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity translate-y-4 group-hover:translate-y-0 duration-500">
                  <span className="text-xl">↗</span>
                </div>
              </div>
              <h4 className="font-display text-3xl font-bold mb-2">{project.title}</h4>
              <p className="text-gray-500 uppercase tracking-widest text-xs font-bold">{project.category}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
