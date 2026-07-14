import Link from "next/link";
import Image from "next/image";
import { fetchGithubProfile, fetchAllRepositories } from "@/lib/github";
import { 
  ArrowRight, 
  Mail, 
  Star, 
  GitFork, 
  Terminal, 
  Cpu, 
  Sparkles, 
  Code2, 
  BookOpen,
  ArrowUpRight
} from "lucide-react";
import { Github, Linkedin } from "@/components/Icons";

export const revalidate = 3600; // Revalidate every hour

export default async function Home() {
  const profile = await fetchGithubProfile();
  const allRepos = await fetchAllRepositories();
  
  // Get 3 most recently updated repositories
  const recentRepos = allRepos.slice(0, 3);

  // Current learning/radar topics
  const learningTopics = [
    { name: "Generative AI & LLMs", icon: Sparkles, color: "text-purple-500 bg-purple-500/10 border-purple-500/20" },
    { name: "LangGraph & Agents", icon: Cpu, color: "text-indigo-500 bg-indigo-500/10 border-indigo-500/20" },
    { name: "Vector Databases", icon: Terminal, color: "text-amber-500 bg-amber-500/10 border-amber-500/20" },
    { name: "Next.js & Server Components", icon: Code2, color: "text-emerald-500 bg-emerald-500/10 border-emerald-500/20" },
  ];

  return (
    <div className="flex flex-col min-h-screen py-10 sm:py-16 md:py-24 bg-zinc-50 dark:bg-black transition-colors">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 w-full flex-grow flex flex-col gap-12 sm:gap-16 md:gap-24">
        
        {/* HERO SECTION */}
        <section className="flex flex-col-reverse md:flex-row items-center md:items-start justify-between gap-8 md:gap-12 pt-4">
          <div className="flex-1 flex flex-col items-center md:items-start text-center md:text-left gap-4 md:gap-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium text-zinc-600 dark:text-zinc-400 bg-zinc-150 border border-zinc-200/60 dark:bg-zinc-900/50 dark:border-zinc-800/80">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              Available for new projects
            </div>
            
            <div className="space-y-2">
              <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-zinc-900 dark:text-zinc-50 font-sans">
                {profile.name}
              </h1>
              <p className="text-lg sm:text-xl font-medium bg-gradient-to-r from-zinc-600 to-zinc-400 dark:from-zinc-100 dark:to-zinc-400 bg-clip-text text-transparent">
                {profile.bio || "AI Engineer | B.Tech CSE Student"}
              </p>
            </div>
            
            <p className="max-w-xl text-sm sm:text-base leading-relaxed text-zinc-500 dark:text-zinc-400">
              I build scalable software architectures, agentic AI systems, and search pipelines. 
              Leveraging state-of-the-art frameworks to turn complex data into intelligent products.
            </p>
            
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-3 w-full">
              <Link
                href="/projects"
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-zinc-900 hover:bg-zinc-800 dark:bg-zinc-50 dark:text-zinc-900 dark:hover:bg-zinc-200 rounded-lg transition-colors border border-zinc-200 dark:border-zinc-800 shadow-sm"
              >
                View Projects
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-zinc-700 bg-white hover:bg-zinc-50 dark:text-zinc-300 dark:bg-zinc-900/50 dark:hover:bg-zinc-900 rounded-lg transition-colors border border-zinc-250 dark:border-zinc-850"
              >
                Let&apos;s Connect
              </Link>
            </div>
          </div>
          
          <div className="relative h-28 w-28 sm:h-36 sm:w-36 md:h-40 md:w-40 flex-shrink-0">
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-tr from-zinc-200 to-zinc-100 dark:from-zinc-800 dark:to-zinc-900 p-[1px] shadow-md">
              <div className="h-full w-full overflow-hidden rounded-2xl bg-zinc-100 dark:bg-zinc-900">
                <Image
                  src={profile.avatarUrl}
                  alt={profile.name}
                  width={160}
                  height={160}
                  priority
                  className="h-full w-full object-cover scale-102 hover:scale-105 transition-transform duration-500"
                />
              </div>
            </div>
          </div>
        </section>

        {/* ANALYTICS / STATS OVERVIEW */}
        <section className="flex flex-col gap-6">
          <div className="flex items-center gap-2">
            <BookOpen className="h-5 w-5 text-zinc-400" />
            <h2 className="text-xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
              GitHub Insights
            </h2>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="flex flex-col p-5 bg-white dark:bg-zinc-900/40 rounded-xl border border-zinc-200/60 dark:border-zinc-800/80">
              <span className="text-xs text-zinc-400 font-medium uppercase tracking-wider">Repositories</span>
              <span className="text-3xl font-extrabold text-zinc-900 dark:text-zinc-50 mt-2">{profile.repoCount}</span>
            </div>
            
            <div className="flex flex-col p-5 bg-white dark:bg-zinc-900/40 rounded-xl border border-zinc-200/60 dark:border-zinc-800/80">
              <span className="text-xs text-zinc-400 font-medium uppercase tracking-wider">Stars Earned</span>
              <span className="text-3xl font-extrabold text-zinc-900 dark:text-zinc-50 mt-2 flex items-center gap-1.5">
                {profile.totalStars}
                <Star className="h-5 w-5 fill-amber-400 text-amber-400" />
              </span>
            </div>

            <div className="flex flex-col p-5 bg-white dark:bg-zinc-900/40 rounded-xl border border-zinc-200/60 dark:border-zinc-800/80">
              <span className="text-xs text-zinc-400 font-medium uppercase tracking-wider">Followers</span>
              <span className="text-3xl font-extrabold text-zinc-900 dark:text-zinc-50 mt-2">{profile.followers}</span>
            </div>

            <div className="flex flex-col p-5 bg-white dark:bg-zinc-900/40 rounded-xl border border-zinc-200/60 dark:border-zinc-800/80">
              <span className="text-xs text-zinc-400 font-medium uppercase tracking-wider">Top Technology</span>
              <span className="text-lg font-bold text-zinc-900 dark:text-zinc-50 mt-3 truncate">
                {profile.languages[0]?.name || "N/A"}
              </span>
            </div>
          </div>

          {/* Language distribution bar */}
          {profile.languages.length > 0 && (
            <div className="flex flex-col gap-3 p-5 bg-white dark:bg-zinc-900/40 rounded-xl border border-zinc-200/60 dark:border-zinc-800/80">
              <span className="text-xs text-zinc-400 font-medium uppercase tracking-wider">Language Distribution</span>
              <div className="flex h-3 w-full rounded-full overflow-hidden bg-zinc-100 dark:bg-zinc-800 mt-1">
                {profile.languages.slice(0, 5).map((lang, idx) => {
                  // Beautiful unique hues
                  const colors = [
                    "bg-blue-500",
                    "bg-yellow-500",
                    "bg-purple-500",
                    "bg-emerald-500",
                    "bg-orange-500"
                  ];
                  return (
                    <div 
                      key={lang.name} 
                      className={`${colors[idx % colors.length]}`} 
                      style={{ width: `${lang.percentage}%` }}
                      title={`${lang.name}: ${lang.percentage}%`}
                    />
                  );
                })}
              </div>
              <div className="flex flex-wrap gap-x-4 gap-y-2 mt-1">
                {profile.languages.slice(0, 5).map((lang, idx) => {
                  const colors = [
                    "bg-blue-500",
                    "bg-yellow-500",
                    "bg-purple-500",
                    "bg-emerald-500",
                    "bg-orange-500"
                  ];
                  return (
                    <div key={lang.name} className="flex items-center gap-1.5 text-xs text-zinc-500 dark:text-zinc-400">
                      <span className={`h-2.5 w-2.5 rounded-full ${colors[idx % colors.length]}`} />
                      <span>{lang.name}</span>
                      <span className="font-semibold text-zinc-700 dark:text-zinc-300">({lang.percentage}%)</span>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </section>

        {/* RADAR & FOCUS */}
        <section className="flex flex-col gap-6">
          <div className="flex items-center gap-2">
            <Terminal className="h-5 w-5 text-zinc-400" />
            <h2 className="text-xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
              Current Focus
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {learningTopics.map((topic) => {
              const Icon = topic.icon;
              return (
                <div 
                  key={topic.name}
                  className="flex items-center gap-4 p-4 bg-white dark:bg-zinc-900/40 rounded-xl border border-zinc-200/60 dark:border-zinc-800/80 hover:border-zinc-300 dark:hover:border-zinc-700 transition-colors"
                >
                  <div className={`p-2.5 rounded-lg border ${topic.color}`}>
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="font-medium text-sm text-zinc-800 dark:text-zinc-200">
                    {topic.name}
                  </span>
                </div>
              );
            })}
          </div>
        </section>

        {/* RECENT PROJECTS */}
        <section className="flex flex-col gap-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Code2 className="h-5 w-5 text-zinc-400" />
              <h2 className="text-xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
                Recent Projects
              </h2>
            </div>
            <Link 
              href="/projects" 
              className="text-xs sm:text-sm font-medium text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100 flex items-center gap-1 group transition-colors"
            >
              See all
              <ArrowRight className="h-4 w-4 transform group-hover:translate-x-0.5 transition-transform" />
            </Link>
          </div>
          
          <div className="flex flex-col gap-4">
            {recentRepos.length === 0 ? (
              <p className="text-zinc-400 dark:text-zinc-500 text-sm">No repositories found or API rate limit exceeded.</p>
            ) : (
              recentRepos.map((repo) => (
                <div 
                  key={repo.id}
                  className="group relative flex flex-col p-5 bg-white dark:bg-zinc-900/20 rounded-xl border border-zinc-200/60 dark:border-zinc-800/80 hover:border-zinc-300 dark:hover:border-zinc-700/80 transition-colors"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="space-y-1">
                      <Link 
                        href={`/projects/${repo.name}`}
                        className="font-bold text-base text-zinc-900 hover:text-zinc-600 dark:text-zinc-100 dark:hover:text-zinc-300 flex items-center gap-1.5 transition-colors"
                      >
                        {repo.name}
                        <ArrowUpRight className="h-3.5 w-3.5 opacity-0 group-hover:opacity-100 transition-opacity" />
                      </Link>
                      <p className="text-xs sm:text-sm text-zinc-500 dark:text-zinc-400 line-clamp-2 max-w-2xl">
                        {repo.description || "No description provided."}
                      </p>
                    </div>

                    <div className="flex items-center gap-3 text-zinc-400 dark:text-zinc-500 text-xs">
                      <span className="flex items-center gap-1">
                        <Star className="h-3.5 w-3.5" />
                        {repo.stars}
                      </span>
                      <span className="flex items-center gap-1">
                        <GitFork className="h-3.5 w-3.5" />
                        {repo.forks}
                      </span>
                    </div>
                  </div>

                  {repo.topics.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 mt-4">
                      {repo.topics.slice(0, 4).map((topic) => (
                        <span 
                          key={topic}
                          className="px-2 py-0.5 rounded-md text-[10px] font-medium bg-zinc-100 text-zinc-600 dark:bg-zinc-900 dark:text-zinc-400 border border-zinc-200/30 dark:border-zinc-800/30"
                        >
                          {topic}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              ))
            )}
          </div>
        </section>

      </div>
    </div>
  );
}
