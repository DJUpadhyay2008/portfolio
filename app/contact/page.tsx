import { Mail, MessageSquare, Send, ArrowRight } from "lucide-react";
import { Github, Linkedin } from "@/components/Icons";

export default function ContactPage() {
  const contactDetails = [
    {
      name: "Email",
      value: "duttupadhyay2008@gmail.com",
      href: "mailto:duttupadhyay2008@gmail.com",
      icon: Mail,
      description: "Direct email contact for project proposals, hiring, or questions."
    },
    {
      name: "LinkedIn",
      value: "DJUpadhyay2008",
      href: "https://linkedin.com/in/DJUpadhyay2008",
      icon: Linkedin,
      description: "Connect with me professionally on LinkedIn."
    },
    {
      name: "GitHub",
      value: "DJUpadhyay2008",
      href: "https://github.com/DJUpadhyay2008",
      icon: Github,
      description: "Explore my open source contributions and check active projects."
    }
  ];

  return (
    <div className="flex flex-col min-h-screen py-10 sm:py-16 bg-zinc-50 dark:bg-black transition-colors">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 w-full flex-grow flex flex-col gap-10">
        
        {/* Header */}
        <div className="space-y-2">
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-zinc-900 dark:text-zinc-50 font-sans">
            Get In Touch
          </h1>
          <p className="text-sm sm:text-base text-zinc-500 dark:text-zinc-400 leading-relaxed">
            Have a question, project proposal, or just want to say hi? Feel free to reach out using the form below or through my socials.
          </p>
        </div>

        {/* Form & Info grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          
          {/* Contact Details List (4 cols) */}
          <div className="md:col-span-5 flex flex-col gap-4">
            {contactDetails.map((detail) => {
              const Icon = detail.icon;
              return (
                <a
                  key={detail.name}
                  href={detail.href}
                  target={detail.name !== "Email" ? "_blank" : undefined}
                  rel={detail.name !== "Email" ? "noopener noreferrer" : undefined}
                  className="p-5 bg-white dark:bg-zinc-900/20 hover:border-zinc-300 dark:hover:border-zinc-700 border border-zinc-200/60 dark:border-zinc-800/80 rounded-2xl shadow-sm transition-all flex flex-col gap-3 group"
                >
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-zinc-50 dark:bg-zinc-900 border border-zinc-200/50 dark:border-zinc-850 rounded-lg group-hover:bg-zinc-100 dark:group-hover:bg-zinc-800 transition-colors">
                      <Icon className="h-4.5 w-4.5 text-zinc-500 dark:text-zinc-400" />
                    </div>
                    <span className="font-bold text-sm text-zinc-900 dark:text-zinc-150">
                      {detail.name}
                    </span>
                  </div>
                  <div className="space-y-1">
                    <p className="text-xs text-zinc-500 dark:text-zinc-400 font-medium">
                      {detail.value}
                    </p>
                    <p className="text-[11px] text-zinc-400 dark:text-zinc-505 leading-relaxed">
                      {detail.description}
                    </p>
                  </div>
                </a>
              );
            })}
          </div>

          {/* Contact Form (7 cols) */}
          <div className="md:col-span-7">
            <form 
              action="https://formspree.io/f/placeholder" // Placeholder form action
              method="POST"
              className="p-6 sm:p-8 bg-white dark:bg-zinc-900/20 border border-zinc-200/60 dark:border-zinc-800/80 rounded-2xl shadow-sm flex flex-col gap-5"
            >
              <h2 className="text-base font-bold text-zinc-900 dark:text-zinc-100 flex items-center gap-2 border-b border-zinc-100 dark:border-zinc-900 pb-3">
                <MessageSquare className="h-4.5 w-4.5 text-zinc-400" />
                Send a Message
              </h2>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="name" className="text-xs font-semibold text-zinc-500 dark:text-zinc-400">
                  Full Name
                </label>
                <input
                  type="text"
                  name="name"
                  id="name"
                  required
                  placeholder="John Doe"
                  className="w-full px-3 py-2 text-sm bg-zinc-50/50 dark:bg-zinc-900/50 border border-zinc-200 dark:border-zinc-800 rounded-lg outline-none focus:border-zinc-300 dark:focus:border-zinc-700 transition-colors text-zinc-900 dark:text-zinc-50 placeholder:text-zinc-400"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="email" className="text-xs font-semibold text-zinc-500 dark:text-zinc-400">
                  Email Address
                </label>
                <input
                  type="email"
                  name="email"
                  id="email"
                  required
                  placeholder="john@example.com"
                  className="w-full px-3 py-2 text-sm bg-zinc-50/50 dark:bg-zinc-900/50 border border-zinc-200 dark:border-zinc-800 rounded-lg outline-none focus:border-zinc-300 dark:focus:border-zinc-700 transition-colors text-zinc-900 dark:text-zinc-50 placeholder:text-zinc-400"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="message" className="text-xs font-semibold text-zinc-500 dark:text-zinc-400">
                  Message
                </label>
                <textarea
                  name="message"
                  id="message"
                  rows={4}
                  required
                  placeholder="Write your message here..."
                  className="w-full px-3 py-2 text-sm bg-zinc-50/50 dark:bg-zinc-900/50 border border-zinc-200 dark:border-zinc-800 rounded-lg outline-none focus:border-zinc-300 dark:focus:border-zinc-700 transition-colors text-zinc-900 dark:text-zinc-50 placeholder:text-zinc-400 resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-semibold text-white bg-zinc-900 hover:bg-zinc-800 dark:bg-zinc-50 dark:text-zinc-900 dark:hover:bg-zinc-200 rounded-lg transition-colors border border-zinc-250 dark:border-zinc-800 shadow-sm"
              >
                Send Message
                <Send className="h-3.5 w-3.5" />
              </button>
            </form>
          </div>

        </div>

      </div>
    </div>
  );
}
