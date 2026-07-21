import { motion } from "framer-motion";
import { ArrowRight, Download } from "lucide-react";
import heroImg from "@/assets/ai-hero.jpg";
import { FloatingIcons } from "./FloatingIcons";

export function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden bg-gradient-hero pt-24"
    >
      <FloatingIcons />

      <div className="relative mx-auto grid w-full max-w-6xl gap-12 px-6 md:grid-cols-2 md:items-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <div className="mb-6 inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-xs font-medium text-muted-foreground">
            <span className="h-2 w-2 rounded-full bg-violet shadow-glow" />
            Available for opportunities
          </div>

          <p className="mb-2 text-sm font-medium tracking-widest text-violet uppercase">
            Hi, I&apos;m
          </p>
          <h1 className="text-4xl font-bold leading-[1.05] sm:text-5xl md:text-6xl">
            Sanjivani P.
            <br />
            <span className="gradient-text">Chewale</span>
          </h1>

          <p className="mt-5 text-lg font-medium text-foreground/80">
            Artificial Intelligence &amp; Data Science Undergraduate
          </p>
          <p className="mt-2 text-sm font-medium text-muted-foreground">
            Machine Learning Enthusiast · AI Developer · Data Analytics
          </p>

          <p className="mt-6 max-w-lg text-base leading-relaxed text-muted-foreground">
            Passionate AI and Data Science undergraduate with hands-on project and internship
            experience. I enjoy building intelligent systems that solve real-world problems using
            Machine Learning, Deep Learning, Data Analytics, and Computer Vision.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-full bg-gradient-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-elegant transition-transform hover:-translate-y-0.5"
            >
              View Projects
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="#"
              className="inline-flex items-center gap-2 rounded-full border border-border glass px-6 py-3 text-sm font-semibold transition-transform hover:-translate-y-0.5"
            >
              <Download className="h-4 w-4" />
              Download Resume
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative mx-auto w-full max-w-md"
        >
          <div className="absolute -inset-6 rounded-[2rem] bg-gradient-primary opacity-30 blur-3xl" />
          <div className="relative overflow-hidden rounded-[2rem] border border-violet/20 shadow-elegant">
            <img
              src={heroImg}
              alt="AI neural network illustration"
              width={1024}
              height={1024}
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-tr from-navy/40 via-transparent to-violet/20" />
          </div>

          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity }}
            className="absolute -bottom-4 -left-4 rounded-2xl glass-strong px-4 py-3 text-xs font-medium"
          >
            <div className="text-muted-foreground">Model Accuracy</div>
            <div className="gradient-text text-lg font-bold">96.4%</div>
          </motion.div>
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 5, repeat: Infinity }}
            className="absolute -right-4 -top-4 rounded-2xl glass-strong px-4 py-3 text-xs font-medium"
          >
            <div className="text-muted-foreground">Neural Nets</div>
            <div className="gradient-text text-lg font-bold">CNN · LSTM</div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
