import { motion } from 'motion/react';

const steps = [
  { num: "01", title: "Discovery", desc: "Understanding your goals, audience, and market landscape." },
  { num: "02", title: "Strategy", desc: "Defining the roadmap to success with data-backed insights." },
  { num: "03", title: "Design", desc: "Creating stunning visuals that resonate with your brand." },
  { num: "04", title: "Development", desc: "Building a rock-solid product with clean, efficient code." }
];

export default function Process() {
  return (
    <section id="process" className="py-32 px-6 bg-[#0F0F0F]">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-24">
          <h2 className="font-display text-xs uppercase tracking-[0.4em] text-brand-primary font-bold mb-4">The Workflow</h2>
          <h3 className="font-display text-4xl md:text-6xl font-bold">SIMPLE BUT <span className="text-gray-500 italic">EFFECTIVE</span></h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, idx) => (
            <motion.div
              key={step.num}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="glass-card p-12 rounded-[3rem] hover:bg-brand-primary/5 transition-colors group cursor-default"
            >
              <span className="font-display text-5xl font-black text-white/5 group-hover:text-brand-primary/20 transition-colors block mb-8">
                {step.num}
              </span>
              <h4 className="font-display text-2xl font-bold mb-4">{step.title}</h4>
              <p className="text-slate-400 text-sm leading-relaxed group-hover:text-slate-300 transition-colors">
                {step.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
