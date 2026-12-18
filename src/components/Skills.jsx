import { motion } from "framer-motion";
import { skills } from "../data/portfolio";

export default function Skills() {
  return (
    <section id="skills" className="py-24 px-8 md:px-20">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <p className="text-accent font-mono text-sm mb-2">02.</p>
          <h2 className="text-3xl font-bold text-white mb-10">Habilidades</h2>

          <div className="grid gap-8 md:grid-cols-3">
            {skills.map((group) => (
              <div
                key={group.category}
                className="bg-dark/80 p-6 rounded-xl border border-primary/20 shadow-[0_0_0_1px_rgba(255,255,255,0.02)]"
              >
                <p className="text-gray-500 uppercase text-xs tracking-[0.16em] mb-4">
                  {group.category}
                </p>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="px-3 py-1 bg-card text-gray-300 rounded-full text-sm border border-primary/10"
                    >
                      {item}
                    </span>
                  ))}
                </div>
                {group.description && (
                  <p className="text-gray-400 text-sm leading-relaxed mt-4">
                    {group.description}
                  </p>
                )}
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}