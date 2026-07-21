import { Github, Linkedin, Mail } from "lucide-react";

export function Footer() {
  return (
    <footer className="relative border-t border-border py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 md:flex-row">
        <p className="text-sm text-muted-foreground">
          Designed &amp; Developed by{" "}
          <span className="gradient-text font-semibold">Sanjivani P. Chewale</span>
        </p>
        <div className="flex items-center gap-3">
          <a
            href="#"
            aria-label="GitHub"
            className="rounded-full border border-border p-2 transition-colors hover:border-violet/40 hover:text-violet"
          >
            <Github className="h-4 w-4" />
          </a>
          <a
            href="#"
            aria-label="LinkedIn"
            className="rounded-full border border-border p-2 transition-colors hover:border-violet/40 hover:text-violet"
          >
            <Linkedin className="h-4 w-4" />
          </a>
          <a
            href="#"
            aria-label="Email"
            className="rounded-full border border-border p-2 transition-colors hover:border-violet/40 hover:text-violet"
          >
            <Mail className="h-4 w-4" />
          </a>
        </div>
      </div>
    </footer>
  );
}
