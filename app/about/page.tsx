import Link from "next/link";
import { 
  ArrowRight, 
  BookOpen, 
  Briefcase, 
  Cpu, 
  FileText, 
  GraduationCap, 
  Terminal 
} from "lucide-react";

export default function AboutPage() {
  const skills = [
    {
      category: "AI & Machine Learning",
      icon: Cpu,
      items: ["Large Language Models (LLMs)", "LangGraph & Agent Orchestration", "Retrieval-Augmented Generation (RAG)", "Vector Databases (ChromaDB, OpenSearch)", "Fine-Tuning & Prompt Engineering"]
    },
    {
      category: "Software Development",
      icon: Terminal,
      items: ["TypeScript / JavaScript", "Python (FastAPI, Flask, PyTorch)", "Next.js (App Router)", "Node.js", "RESTful & GraphQL APIs"]
    },
    {
      category: "Tools & Infrastructure",
      icon: BookOpen,
      items: ["Docker & Containerization", "Git & CI/CD Pipelines", "Linux Administration", "Cloud Services (AWS, GCP)", "SQL & NoSQL Databases"]
    }
  ];

  return (
    <div className="flex flex-col min-h-screen py-10 sm:py-16 bg-zinc-50 dark:bg-black transition-colors">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 w-full flex-grow flex flex-col gap-10">
        
        {/* Header */}
        <div className="space-y-2">
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-zinc-900 dark:text-zinc-50 font-sans">
            About Me
          </h1>
          <p className="text-sm sm:text-base text-zinc-500 dark:text-zinc-400 leading-relaxed">
            Get to know my journey, my background, and the technologies I work with.
          </p>
        </div>

        {/* Bio Section */}
        <section className="p-6 sm:p-8 bg-white dark:bg-zinc-900/20 rounded-2xl border border-zinc-200/60 dark:border-zinc-800/80 shadow-sm space-y-4">
          <h2 className="text-lg font-bold text-zinc-900 dark:text-zinc-100">
            Who is Dutt Upadhyay?
          </h2>
          <p className="text-sm sm:text-base text-zinc-650 dark:text-zinc-400 leading-relaxed">
            I am a B.Tech Computer Science &amp; Engineering student who is deeply passionate about Artificial Intelligence and software engineering. I specialize in building intelligent agents, hybrid search workflows, and data orchestration systems.
          </p>
          <p className="text-sm sm:text-base text-zinc-650 dark:text-zinc-400 leading-relaxed">
            Currently, I focus on integrating Large Language Models (LLMs) with enterprise tools, structuring multi-agent systems via LangGraph, and deploying production-grade semantic search solutions. I enjoy analyzing systems, debugging infrastructure, and building scalable codebases.
          </p>
        </section>

        {/* Timeline / Education & Experience */}
        <section className="space-y-6">
          <h2 className="text-xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50 flex items-center gap-2">
            <GraduationCap className="h-5 w-5 text-zinc-400" />
            Education &amp; Experience
          </h2>
          
          <div className="relative pl-6 border-l border-zinc-200 dark:border-zinc-800 space-y-8">
            {/* Timeline Item 1 */}
            <div className="relative">
              <span className="absolute -left-[31px] top-1.5 flex h-4.5 w-4.5 items-center justify-center rounded-full bg-zinc-200 dark:bg-zinc-800 border-4 border-zinc-50 dark:border-black"></span>
              <div className="space-y-1">
                <span className="text-xs font-semibold text-indigo-650 dark:text-indigo-400">2023 &mdash; Present</span>
                <h3 className="text-base font-bold text-zinc-900 dark:text-zinc-50">
                  Bachelor of Technology in Computer Science
                </h3>
                <p className="text-xs text-zinc-550 dark:text-zinc-450 font-medium">B.Tech CSE Student</p>
                <p className="text-xs sm:text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed pt-1">
                  Focusing on core computer science subjects, algorithms, database systems, and practical machine learning paradigms.
                </p>
              </div>
            </div>

            {/* Timeline Item 2 */}
            <div className="relative">
              <span className="absolute -left-[31px] top-1.5 flex h-4.5 w-4.5 items-center justify-center rounded-full bg-zinc-200 dark:bg-zinc-800 border-4 border-zinc-50 dark:border-black"></span>
              <div className="space-y-1">
                <span className="text-xs font-semibold text-indigo-650 dark:text-indigo-400">Ongoing</span>
                <h3 className="text-base font-bold text-zinc-900 dark:text-zinc-50">
                  Open Source AI Engineer &amp; Builder
                </h3>
                <p className="text-xs text-zinc-550 dark:text-zinc-450 font-medium">Self-directed projects &amp; Contributions</p>
                <p className="text-xs sm:text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed pt-1">
                  Developing full-stack workflows incorporating advanced retrieval models, graph data memory structures (Neo4j), and containerized APIs using Docker.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Skills Grid */}
        <section className="space-y-6">
          <h2 className="text-xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50 flex items-center gap-2">
            <Briefcase className="h-5 w-5 text-zinc-400" />
            Skills &amp; Toolkit
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {skills.map((skillGroup) => {
              const Icon = skillGroup.icon;
              return (
                <div 
                  key={skillGroup.category} 
                  className="p-5 bg-white dark:bg-zinc-900/20 border border-zinc-200/60 dark:border-zinc-800/80 rounded-2xl shadow-sm space-y-4"
                >
                  <div className="flex items-center gap-2 border-b border-zinc-100 dark:border-zinc-900 pb-3">
                    <Icon className="h-4.5 w-4.5 text-zinc-400" />
                    <h3 className="text-sm font-bold text-zinc-900 dark:text-zinc-100">
                      {skillGroup.category}
                    </h3>
                  </div>
                  <ul className="space-y-2">
                    {skillGroup.items.map((skill) => (
                      <li 
                        key={skill}
                        className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed flex items-start gap-1.5"
                      >
                        <span className="h-1.5 w-1.5 rounded-full bg-zinc-400 mt-1.5 flex-shrink-0" />
                        {skill}
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </section>

        {/* Call to action */}
        <section className="flex flex-col sm:flex-row items-center justify-between p-6 bg-zinc-900 text-white dark:bg-zinc-900/50 dark:border dark:border-zinc-800/80 rounded-2xl gap-4">
          <div className="space-y-1 text-center sm:text-left">
            <h3 className="text-base font-bold">Interested in collaborating?</h3>
            <p className="text-xs text-zinc-400">Let&apos;s build something innovative together.</p>
          </div>
          <Link
            href="/contact"
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold bg-white text-zinc-900 hover:bg-zinc-100 rounded-lg transition-colors border border-transparent shadow-sm flex-shrink-0"
          >
            Get in touch
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </section>

      </div>
    </div>
  );
}
