import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/portfolio/Navbar";
import { Hero } from "@/components/portfolio/Hero";
import { About } from "@/components/portfolio/About";
import { Skills } from "@/components/portfolio/Skills";
import { Projects } from "@/components/portfolio/Projects";
import { Experience } from "@/components/portfolio/Experience";
import { Certifications } from "@/components/portfolio/Certifications";
import { Contact } from "@/components/portfolio/Contact";
import { Footer } from "@/components/portfolio/Footer";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Sanjivani P. Chewale — AI & Data Science Portfolio" },
      {
        name: "description",
        content:
          "Portfolio of Sanjivani P. Chewale — AI & Data Science undergraduate specializing in Machine Learning, Deep Learning, Computer Vision and Data Analytics.",
      },
      { property: "og:title", content: "Sanjivani P. Chewale — AI Engineer Portfolio" },
      {
        property: "og:description",
        content:
          "Projects, skills and experience of an AI & Data Science undergraduate building intelligent systems.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="relative overflow-x-hidden">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Certifications />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
