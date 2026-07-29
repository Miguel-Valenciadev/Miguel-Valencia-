import { motion } from "framer-motion";

const lines = [
  { code: "const dev = { name: 'Miguel' }", delay: 0 },
  { code: "stack: ['React', 'Node.js']", delay: 0.15 },
  { code: "status: 'building...'", delay: 0.3 },
  { code: "await learn(everyDay)", delay: 0.45 },
  { code: "return <Opportunity />", delay: 0.6 },
];

export default function HeroVisual() {
  return (
    <div className="relative w-full max-w-sm mx-auto hidden md:block">
      <div className="absolute inset-0 bg-primary/20 rounded-full blur-3xl" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="relative bg-dark/80 border border-primary/20 rounded-xl p-6 font-mono text-sm shadow-[0_0_0_1px_rgba(255,255,255,0.02)]"
      >
        <div className="flex gap-1.5 mb-4">
          <span className="w-3 h-3 rounded-full bg-red-500/70" />
          <span className="w-3 h-3 rounded-full bg-yellow-500/70" />
          <span className="w-3 h-3 rounded-full bg-green-500/70" />
        </div>

        {lines.map((line, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.4 + line.delay }}
            className="text-gray-400 mb-2"
          >
            <span className="text-accent mr-2">{i + 1}</span>
            {line.code}
          </motion.div>
        ))}

        <motion.span
          animate={{ opacity: [1, 0, 1] }}
          transition={{ duration: 1, repeat: Infinity }}
          className="inline-block w-2 h-4 bg-accent ml-6"
        />
      </motion.div>
    </div>
  );
}