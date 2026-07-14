import { Mail, FileText } from "lucide-react";
import { Github, Linkedin } from "@/components/Icons";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full border-t border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950 transition-colors">
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Branding & Tech Stack */}
        <div className="flex flex-col items-center md:items-start text-center md:text-left gap-1">
          <p className="text-sm font-medium text-zinc-900 dark:text-zinc-50">
            Dutt Upadhyay
          </p>
          <p className="text-xs text-zinc-500 dark:text-zinc-400">
            AI Engineer &bull; B.Tech CSE Student
          </p>
          <p className="text-[10px] text-zinc-400 dark:text-zinc-500 mt-1">
            Built dynamically using Next.js, Tailwind CSS &amp; GitHub REST API.
          </p>
        </div>

        {/* Social and Navigation */}
        <div className="flex flex-col items-center md:items-end gap-3">
          <div className="flex space-x-4">
            <a
              href="https://github.com/DJUpadhyay2008"
              target="_blank"
              rel="noopener noreferrer"
              className="text-zinc-500 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-100 transition-colors"
              aria-label="GitHub Profile"
            >
              <Github className="h-5 w-5" />
            </a>
            <a
              href="https://linkedin.com/in/DJUpadhyay2008"
              target="_blank"
              rel="noopener noreferrer"
              className="text-zinc-500 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-100 transition-colors"
              aria-label="LinkedIn Profile"
            >
              <Linkedin className="h-5 w-5" />
            </a>
            <a
              href="mailto:duttupadhyay2008@gmail.com"
              className="text-zinc-500 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-100 transition-colors"
              aria-label="Email Address"
            >
              <Mail className="h-5 w-5" />
            </a>
            <a
              href="#resume-link-placeholder" // Placeholder for resume
              className="text-zinc-500 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-100 transition-colors"
              aria-label="View Resume"
            >
              <FileText className="h-5 w-5" />
            </a>
          </div>
          <p className="text-xs text-zinc-400 dark:text-zinc-500">
            &copy; {currentYear} Dutt Upadhyay. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
