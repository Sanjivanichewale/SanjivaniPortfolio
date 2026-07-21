import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, Linkedin, Github, MapPin, Send } from "lucide-react";
import { z } from "zod";
import { Section } from "./Section";

const schema = z.object({
  name: z.string().trim().min(1, "Name required").max(100),
  email: z.string().trim().email("Invalid email").max(255),
  message: z.string().trim().min(1, "Message required").max(1000),
});

const contactItems = [
  { icon: Mail, label: "Email", value: "sanjivani@example.com", href: "mailto:sanjivani@example.com" },
  { icon: Phone, label: "Phone", value: "+91 7499342538", href: "tel:+917499342538" },
  { icon: Linkedin, label: "LinkedIn", value: "linkedin.com/in/sanjivani", href: "#" },
  { icon: Github, label: "GitHub", value: "github.com/sanjivani", href: "#" },
  { icon: MapPin, label: "Location", value: "Nashik, India", href: "#" },
];

export function Contact() {
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [errors, setErrors] = useState<Partial<Record<string, string>>>({});

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const result = schema.safeParse({
      name: fd.get("name"),
      email: fd.get("email"),
      message: fd.get("message"),
    });
    if (!result.success) {
      const es: Record<string, string> = {};
      result.error.issues.forEach((i) => (es[i.path[0] as string] = i.message));
      setErrors(es);
      setStatus("error");
      return;
    }
    setErrors({});
    setStatus("success");
    e.currentTarget.reset();
  };

  return (
    <Section
      id="contact"
      eyebrow="Contact"
      title="Let's build something together"
      subtitle="Have a project, opportunity, or question? Drop a message — I'll get back soon."
    >
      <div className="grid gap-8 md:grid-cols-5">
        <div className="space-y-3 md:col-span-2">
          {contactItems.map((c, i) => (
            <motion.a
              key={c.label}
              href={c.href}
              initial={{ opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.06 }}
              className="flex items-center gap-4 rounded-xl glass p-4 transition-all hover:-translate-y-0.5 hover:shadow-elegant"
            >
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-primary text-primary-foreground">
                <c.icon className="h-4 w-4" />
              </div>
              <div className="min-w-0">
                <div className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                  {c.label}
                </div>
                <div className="truncate text-sm font-medium">{c.value}</div>
              </div>
            </motion.a>
          ))}
        </div>

        <motion.form
          onSubmit={onSubmit}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="space-y-4 rounded-2xl glass-strong p-6 md:col-span-3"
        >
          <div>
            <label className="mb-1.5 block text-xs font-medium text-muted-foreground">Name</label>
            <input
              name="name"
              maxLength={100}
              className="w-full rounded-lg border border-border bg-background/60 px-4 py-2.5 text-sm outline-none transition-colors focus:border-violet"
              placeholder="Your name"
            />
            {errors.name && <p className="mt-1 text-xs text-destructive">{errors.name}</p>}
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-medium text-muted-foreground">Email</label>
            <input
              name="email"
              type="email"
              maxLength={255}
              className="w-full rounded-lg border border-border bg-background/60 px-4 py-2.5 text-sm outline-none transition-colors focus:border-violet"
              placeholder="you@example.com"
            />
            {errors.email && <p className="mt-1 text-xs text-destructive">{errors.email}</p>}
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-medium text-muted-foreground">Message</label>
            <textarea
              name="message"
              maxLength={1000}
              rows={5}
              className="w-full resize-none rounded-lg border border-border bg-background/60 px-4 py-2.5 text-sm outline-none transition-colors focus:border-violet"
              placeholder="Tell me about your project..."
            />
            {errors.message && <p className="mt-1 text-xs text-destructive">{errors.message}</p>}
          </div>

          <button
            type="submit"
            className="group inline-flex items-center gap-2 rounded-full bg-gradient-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-elegant transition-transform hover:-translate-y-0.5"
          >
            Send message
            <Send className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </button>

          {status === "success" && (
            <p className="text-sm text-violet">Thanks — your message has been noted!</p>
          )}
        </motion.form>
      </div>
    </Section>
  );
}
