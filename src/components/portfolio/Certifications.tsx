import { motion } from "framer-motion";
import { Award, Trophy } from "lucide-react";
import { Section } from "./Section";
import { certifications, achievements } from "@/lib/portfolio-data";

export function Certifications() {
  return (
    <Section
      id="certifications"
      eyebrow="Certifications & Achievements"
      title="Learning never stops"
      subtitle="Courses, competitions and community — a summary of milestones."
    >
      <div className="grid gap-10 md:grid-cols-2">
        <div>
          <h3 className="mb-5 flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-muted-foreground">
            <Award className="h-4 w-4 text-violet" />
            Certifications
          </h3>
          <div className="grid gap-3 sm:grid-cols-2">
            {certifications.map((c, i) => (
              <motion.div
                key={c.title}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.06 }}
                className="rounded-xl glass p-4 transition-transform hover:-translate-y-0.5"
              >
                <div className="text-sm font-semibold">{c.title}</div>
                <div className="mt-0.5 text-xs text-muted-foreground">{c.issuer}</div>
              </motion.div>
            ))}
          </div>
        </div>

        <div>
          <h3 className="mb-5 flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-muted-foreground">
            <Trophy className="h-4 w-4 text-violet" />
            Achievements
          </h3>
          <ul className="space-y-2.5">
            {achievements.map((a, i) => (
              <motion.li
                key={a}
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
                className="flex items-center gap-3 rounded-xl border border-border bg-card/40 px-4 py-3 text-sm"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-gradient-primary" />
                {a}
              </motion.li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}
