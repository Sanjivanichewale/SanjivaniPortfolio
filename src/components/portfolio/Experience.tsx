import { motion } from "framer-motion";
import { Briefcase, GraduationCap } from "lucide-react";
import { Section } from "./Section";
import { timeline } from "@/lib/portfolio-data";

export function Experience() {
  return (
    <Section
      id="experience"
      eyebrow="Experience"
      title="Journey & milestones"
      subtitle="Education, internships, and hands-on impact."
    >
      <div className="relative">
        <div className="absolute left-4 top-0 h-full w-px bg-gradient-to-b from-violet via-navy to-transparent md:left-1/2" />

        <div className="space-y-10">
          {timeline.map((item, i) => {
            const Icon = item.type === "work" ? Briefcase : GraduationCap;
            const isRight = i % 2 === 1;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className={`relative flex flex-col gap-4 md:flex-row md:items-center ${
                  isRight ? "md:flex-row-reverse" : ""
                }`}
              >
                <div className="ml-12 flex-1 md:ml-0 md:px-8">
                  <div className="rounded-2xl glass p-6 shadow-glass">
                    <p className="text-xs font-semibold uppercase tracking-widest text-violet">
                      {item.year}
                    </p>
                    <h3 className="mt-1 text-lg font-semibold">{item.title}</h3>
                    <p className="mt-1 text-sm text-muted-foreground">{item.org}</p>
                    {item.detail && (
                      <p className="mt-3 text-sm text-muted-foreground">{item.detail}</p>
                    )}
                  </div>
                </div>

                <div className="absolute left-0 top-6 flex h-8 w-8 items-center justify-center rounded-full bg-gradient-primary text-primary-foreground shadow-glow md:left-1/2 md:top-1/2 md:-translate-x-1/2 md:-translate-y-1/2">
                  <Icon className="h-4 w-4" />
                </div>

                <div className="hidden flex-1 md:block" />
              </motion.div>
            );
          })}
        </div>
      </div>
    </Section>
  );
}
