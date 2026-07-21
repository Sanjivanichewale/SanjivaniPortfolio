import { motion } from "framer-motion";
import { Brain, Cpu, Database, Sparkles, Network, BarChart3 } from "lucide-react";

const icons = [
  { Icon: Brain, top: "10%", left: "8%", delay: 0 },
  { Icon: Cpu, top: "20%", left: "85%", delay: 0.5 },
  { Icon: Database, top: "70%", left: "10%", delay: 1 },
  { Icon: Sparkles, top: "78%", left: "82%", delay: 1.5 },
  { Icon: Network, top: "45%", left: "92%", delay: 2 },
  { Icon: BarChart3, top: "55%", left: "4%", delay: 2.5 },
];

export function FloatingIcons() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {icons.map(({ Icon, top, left, delay }, i) => (
        <motion.div
          key={i}
          className="absolute text-violet/40"
          style={{ top, left }}
          initial={{ opacity: 0, y: 20 }}
          animate={{
            opacity: [0.3, 0.7, 0.3],
            y: [0, -20, 0],
            rotate: [0, 10, 0],
          }}
          transition={{
            duration: 6,
            delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <Icon className="h-8 w-8 md:h-10 md:w-10" strokeWidth={1.5} />
        </motion.div>
      ))}
    </div>
  );
}
