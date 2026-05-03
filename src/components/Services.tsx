import { motion } from 'motion/react';
import { Palette, Globe, Layers, Zap } from 'lucide-react';

const services = [
  {
    title: "Web Design",
    description: "Creating visually stunning, user-centric designs that capture your brand's essence.",
    icon: <Palette className="w-8 h-8" />,
    color: "bg-blue-500/20"
  },
  {
    title: "Development",
    description: "Building fast, performant, and scalable applications using the latest technologies.",
    icon: <Globe className="w-8 h-8" />,
    color: "bg-brand-primary/20"
  },
  {
    title: "Branding",
    description: "Defining your identity and making sure you stand out in a crowded digital landscape.",
    icon: <Layers className="w-8 h-8" />,
    color: "bg-purple-500/20"
  },
  {
    title: "Optimization",
    description: "Maximizing performance and SEO to ensure your message reaches the right audience.",
    icon: <Zap className="w-8 h-8" />,
    color: "bg-yellow-500/20"
  }
];

export default function Services() {
  return (
    <section id="services" className="py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-end justify-between mb-20 gap-8">
          <div className="max-w-2xl">
            <h2 className="font-display text-xs uppercase tracking-[0.3em] text-brand-primary font-bold mb-4">Our Expertise</h2>
            <h3 className="font-display text-4xl md:text-6xl font-bold leading-tight">
              WE TRANSFORM IDEAS INTO <span className="text-gray-500 italic">DIGITAL REALITY</span>
            </h3>
          </div>
          <p className="max-w-xs text-gray-500 text-sm leading-relaxed pb-2 border-l border-gray-800 pl-6">
            We don't just build websites; we create digital assets that drive growth and inspire users across the globe.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -10, scale: 1.02 }}
              className="glass-card p-10 rounded-[2.5rem] group hover:bg-brand-primary/5 transition-all duration-500 cursor-pointer"
            >
              <div className={service.color + " w-16 h-16 rounded-2xl flex items-center justify-center mb-8 border border-white/5"}>
                {service.icon}
              </div>
              <h4 className="font-display text-2xl font-bold mb-4">{service.title}</h4>
              <p className="text-gray-400 text-sm leading-relaxed mb-8 group-hover:text-gray-300">
                {service.description}
              </p>
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-brand-primary opacity-0 group-hover:opacity-100 transition-opacity">
                Learn More <span>→</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
