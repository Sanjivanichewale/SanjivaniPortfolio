import { motion } from "framer-motion";
import { GraduationCap, Brain, Users } from "lucide-react";
import { Section } from "./Section";

const highlights = [
  {
    icon: GraduationCap,
    title: "B.Tech AI & DS",
    text: "K.K. Wagh Institute of Engineering Education and Research",
  },
  {
    icon: Brain,
    title: "ML & Deep Learning",
    text: "Building intelligent models for real-world impact",
  },
  {
    icon: Users,
    title: "Team Player",
    text: "Communication, teamwork and quick learner",
  },
];

const traits = [
  "Machine Learning",
  "Deep Learning",
  "AI",
  "Problem Solving",
  "Teamwork",
  "Communication",
  "Quick Learner",
];

export function About() {
  return (
    <Section id="about" eyebrow="About Me" title="Curious mind. Building with AI." subtitle="I'm a passionate learner pursuing Artificial Intelligence & Data Science — turning ideas into intelligent systems.">
      <div className="grid gap-6 md:grid-cols-3">
        {highlights.map((h, i) => (
          <motion.div
            key={h.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className="rounded-2xl glass p-6 transition-transform hover:-translate-y-1"
          >
            <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-primary text-primary-foreground shadow-glow">
              <h.icon className="h-5 w-5" />
            </div>
            <h3 className="text-lg font-semibold">{h.title}</h3>
            <p className="mt-1 text-sm text-muted-foreground">{h.text}</p>
          </motion.div>
        ))}
      </div>

      <div className="mt-10 flex flex-wrap gap-2">
        {traits.map((t, i) => (
          <motion.span
            key={t}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.3, delay: i * 0.05 }}
            className="rounded-full border border-violet/20 bg-secondary px-4 py-1.5 text-xs font-medium text-secondary-foreground"
          >
            {t}
          </motion.span>
        ))}
      </div>
    </Section>
  );
}
