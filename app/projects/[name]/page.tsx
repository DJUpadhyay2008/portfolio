import { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { fetchAllRepositories } from "@/lib/github";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeRaw from "rehype-raw";
import { 
  ArrowLeft, 
  Star, 
  GitFork, 
  Globe, 
  Scale, 
  Calendar, 
  HardDrive,
  Link2,
  Tag
} from "lucide-react";
import { Github } from "@/components/Icons";

interface ProjectPageProps {
  params: Promise<{
    name: string;
  }>;
}

// 1. Generate static paths for all public repositories during build
export async function generateStaticParams() {
  const repos = await fetchAllRepositories();
  return repos.map((repo) => ({
    name: repo.name,
  }));
}

// Helper for formatting date
function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

// Helper to convert language bytes to percentages
function getLanguageBreakdown(languages: Record<string, number>) {
  const total = Object.values(languages).reduce((sum, bytes) => sum + bytes, 0);
  if (total === 0) return [];
  
  return Object.entries(languages)
    .map(([name, bytes]) => ({
      name,
      percentage: Math.round((bytes / total) * 1000) / 10, // 1 decimal place
    }))
    .sort((a, b) => b.percentage - a.percentage);
}

// Helper to resolve relative README asset paths to absolute GitHub URLs
function transformReadmeUrls(markdown: string | null, repoOwner: string, repoName: string, branch: string): string {
  if (!markdown) return "";
  const baseUrl = `https://raw.githubusercontent.com/${repoOwner}/${repoName}/${branch}`;
  const htmlBaseUrl = `https://github.com/${repoOwner}/${repoName}/blob/${branch}`;

  // Replace relative image URLs: ![alt](path)
  let transformed = markdown.replace(
    /!\[([^\]]*)\]\(((?!http|https|ftp|mailto|#|\/)[^\)]+)\)/g,
    (_, alt, path) => `![${alt}](${baseUrl}/${path})`
  );

  // Replace relative link URLs: [text](path)
  transformed = transformed.replace(
    /\[([^\]]*)\]\(((?!http|https|ftp|mailto|#|\/)[^\)]+)\)/g,
    (_, text, path) => `[${text}](${htmlBaseUrl}/${path})`
  );

  return transformed;
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { name } = await params;
  const repos = await fetchAllRepositories();
  const repo = repos.find((r) => r.name.toLowerCase() === name.toLowerCase());

  if (!repo) {
    notFound();
  }

  const owner = process.env.GITHUB_USERNAME || "DJUpadhyay2008";
  const languages = getLanguageBreakdown(repo.languages);
  const transformedReadme = transformReadmeUrls(repo.readme, owner, repo.name, repo.defaultBranch);

  return (
    <div className="flex flex-col min-h-screen py-8 sm:py-12 md:py-16 bg-zinc-50 dark:bg-black transition-colors">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 w-full flex-grow flex flex-col gap-6 sm:gap-8">
        
        {/* Back Link */}
        <div>
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 text-sm font-medium text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100 transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Projects
          </Link>
        </div>

        {/* Page Header Area */}
        <div className="flex flex-col md:flex-row justify-between items-start gap-4 pb-6 border-b border-zinc-200 dark:border-zinc-800/80">
          <div className="space-y-2">
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-zinc-900 dark:text-zinc-50 font-sans">
              {repo.name}
            </h1>
            <p className="text-sm sm:text-base text-zinc-500 dark:text-zinc-400 leading-relaxed max-w-3xl">
              {repo.description || "No description provided."}
            </p>
          </div>

          <div className="flex flex-wrap gap-2.5 mt-2 flex-shrink-0">
            <a
              href={repo.htmlUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-zinc-900 hover:bg-zinc-800 dark:bg-zinc-50 dark:text-zinc-900 dark:hover:bg-zinc-200 rounded-lg transition-colors border border-zinc-250 dark:border-zinc-800"
            >
              <Github className="h-4 w-4" />
              Source Code
            </a>
            {repo.homepage && (
              <a
                href={repo.homepage}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-zinc-700 bg-white hover:bg-zinc-50 dark:text-zinc-300 dark:bg-zinc-900/50 dark:hover:bg-zinc-900 rounded-lg transition-colors border border-zinc-250 dark:border-zinc-850"
              >
                <Globe className="h-4 w-4" />
                Live Demo
              </a>
            )}
          </div>
        </div>

        {/* Main Content & Sidebar Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12">
          
          {/* README (Left 8 cols) */}
          <div className="lg:col-span-8 flex flex-col">
            <div className="p-6 sm:p-8 bg-white dark:bg-zinc-900/20 rounded-2xl border border-zinc-200/60 dark:border-zinc-800/80 shadow-sm">
              <h2 className="text-xs text-zinc-400 font-bold uppercase tracking-wider mb-6 flex items-center gap-1.5">
                <Link2 className="h-4 w-4 text-zinc-400" />
                README.md
              </h2>

              {repo.readme ? (
                <div className="prose prose-zinc max-w-none dark:prose-invert">
                  <ReactMarkdown
                    remarkPlugins={[remarkGfm]}
                    rehypePlugins={[rehypeRaw]}
                    components={{
                      h1: ({node, ...props}) => <h1 className="text-2xl sm:text-3xl font-extrabold border-b border-zinc-100 dark:border-zinc-900 pb-2 mb-4 mt-6 text-zinc-900 dark:text-zinc-50 font-sans" {...props} />,
                      h2: ({node, ...props}) => <h2 className="text-xl sm:text-2xl font-bold border-b border-zinc-100 dark:border-zinc-900 pb-1.5 mb-3 mt-5 text-zinc-900 dark:text-zinc-50 font-sans" {...props} />,
                      h3: ({node, ...props}) => <h3 className="text-lg sm:text-xl font-semibold mb-2.5 mt-4 text-zinc-900 dark:text-zinc-50 font-sans" {...props} />,
                      p: ({node, ...props}) => <p className="mb-4 leading-relaxed text-zinc-600 dark:text-zinc-400 text-sm sm:text-base" {...props} />,
                      a: ({node, ...props}) => <a className="text-zinc-900 hover:text-zinc-700 dark:text-zinc-50 dark:hover:text-zinc-300 underline font-medium transition-colors" target="_blank" rel="noopener noreferrer" {...props} />,
                      ul: ({node, ...props}) => <ul className="list-disc pl-6 mb-4 space-y-1 text-zinc-650 dark:text-zinc-400 text-sm sm:text-base" {...props} />,
                      ol: ({node, ...props}) => <ol className="list-decimal pl-6 mb-4 space-y-1 text-zinc-650 dark:text-zinc-400 text-sm sm:text-base" {...props} />,
                      li: ({node, ...props}) => <li className="leading-relaxed" {...props} />,
                      code: ({node, inline, className, children, ...props}: any) => {
                        const match = /language-(\w+)/.exec(className || "");
                        return !inline && match ? (
                          <pre className="p-4 bg-zinc-50 dark:bg-zinc-900/60 border border-zinc-200/50 dark:border-zinc-800/80 rounded-xl overflow-x-auto my-4 text-xs font-mono text-zinc-800 dark:text-zinc-200">
                            <code className={className} {...props}>
                              {children}
                            </code>
                          </pre>
                        ) : (
                          <code className="px-1.5 py-0.5 bg-zinc-100 dark:bg-zinc-900/80 rounded border border-zinc-200/50 dark:border-zinc-800/80 font-mono text-xs text-rose-600 dark:text-rose-400" {...props}>
                            {children}
                          </code>
                        );
                      },
                      blockquote: ({node, ...props}) => (
                        <blockquote className="border-l-4 border-zinc-300 dark:border-zinc-700 pl-4 py-1.5 italic text-zinc-500 dark:text-zinc-400 my-4 bg-zinc-50 dark:bg-zinc-900/20 rounded-r-lg" {...props} />
                      ),
                      table: ({node, ...props}) => (
                        <div className="overflow-x-auto w-full mb-6 border border-zinc-200/50 dark:border-zinc-850 rounded-xl shadow-sm">
                          <table className="min-w-full divide-y divide-zinc-200 dark:divide-zinc-850 text-left text-xs sm:text-sm" {...props} />
                        </div>
                      ),
                      thead: ({node, ...props}) => <thead className="bg-zinc-50 dark:bg-zinc-900/50" {...props} />,
                      tbody: ({node, ...props}) => <tbody className="divide-y divide-zinc-200/50 dark:divide-zinc-850/50 bg-white dark:bg-black/20" {...props} />,
                      tr: ({node, ...props}) => <tr className="hover:bg-zinc-50/50 dark:hover:bg-zinc-900/10 transition-colors" {...props} />,
                      th: ({node, ...props}) => <th className="px-4 py-3 font-semibold text-zinc-700 dark:text-zinc-300" {...props} />,
                      td: ({node, ...props}) => <td className="px-4 py-3 text-zinc-600 dark:text-zinc-450 border-t border-zinc-100 dark:border-zinc-900" {...props} />,
                      img: ({node, ...props}) => (
                        <img className="rounded-xl border border-zinc-200 dark:border-zinc-800 my-4 max-h-[450px] object-contain mx-auto shadow-sm" {...props} />
                      ),
                    }}
                  >
                    {transformedReadme}
                  </ReactMarkdown>
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center py-12 text-zinc-400 dark:text-zinc-500">
                  <p className="text-sm font-medium">No README available for this repository.</p>
                  <a href={repo.htmlUrl} target="_blank" rel="noopener noreferrer" className="text-xs text-zinc-900 dark:text-zinc-50 hover:underline mt-2">
                    Browse code on GitHub
                  </a>
                </div>
              )}
            </div>
          </div>

          {/* Stats & Metadata Sidebar (Right 4 cols) */}
          <div className="lg:col-span-4 flex flex-col gap-6">
            
            {/* Project Stats card */}
            <div className="p-5 bg-white dark:bg-zinc-900/20 rounded-2xl border border-zinc-200/60 dark:border-zinc-800/80 shadow-sm flex flex-col gap-4">
              <h3 className="text-xs text-zinc-400 font-bold uppercase tracking-wider border-b border-zinc-100 dark:border-zinc-900 pb-2">
                Project Stats
              </h3>
              
              <div className="space-y-3.5">
                <div className="flex justify-between items-center text-sm">
                  <span className="text-zinc-500 dark:text-zinc-400 flex items-center gap-1.5">
                    <Star className="h-4 w-4 text-zinc-400" />
                    Stars
                  </span>
                  <span className="font-semibold text-zinc-900 dark:text-zinc-50">{repo.stars}</span>
                </div>
                
                <div className="flex justify-between items-center text-sm">
                  <span className="text-zinc-500 dark:text-zinc-400 flex items-center gap-1.5">
                    <GitFork className="h-4 w-4 text-zinc-400" />
                    Forks
                  </span>
                  <span className="font-semibold text-zinc-900 dark:text-zinc-50">{repo.forks}</span>
                </div>

                {repo.license && (
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-zinc-500 dark:text-zinc-400 flex items-center gap-1.5">
                      <Scale className="h-4 w-4 text-zinc-400" />
                      License
                    </span>
                    <span className="font-semibold text-zinc-900 dark:text-zinc-50 truncate max-w-[150px]" title={repo.license}>
                      {repo.license}
                    </span>
                  </div>
                )}

                <div className="flex justify-between items-center text-sm">
                  <span className="text-zinc-500 dark:text-zinc-400 flex items-center gap-1.5">
                    <Calendar className="h-4 w-4 text-zinc-400" />
                    Created
                  </span>
                  <span className="font-semibold text-zinc-900 dark:text-zinc-50">{formatDate(repo.createdAt)}</span>
                </div>

                <div className="flex justify-between items-center text-sm">
                  <span className="text-zinc-500 dark:text-zinc-400 flex items-center gap-1.5">
                    <Calendar className="h-4 w-4 text-zinc-400" />
                    Last Commit
                  </span>
                  <span className="font-semibold text-zinc-900 dark:text-zinc-50">{formatDate(repo.pushedAt)}</span>
                </div>
              </div>
            </div>

            {/* Language Breakdown card */}
            {languages.length > 0 && (
              <div className="p-5 bg-white dark:bg-zinc-900/20 rounded-2xl border border-zinc-200/60 dark:border-zinc-800/80 shadow-sm flex flex-col gap-3">
                <h3 className="text-xs text-zinc-400 font-bold uppercase tracking-wider border-b border-zinc-100 dark:border-zinc-900 pb-2">
                  Languages
                </h3>
                
                {/* Visual bar */}
                <div className="flex h-2.5 w-full rounded-full overflow-hidden bg-zinc-100 dark:bg-zinc-800 my-1">
                  {languages.map((lang, idx) => {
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
                        className={colors[idx % colors.length]} 
                        style={{ width: `${lang.percentage}%` }}
                      />
                    );
                  })}
                </div>

                {/* Details list */}
                <div className="space-y-2 mt-2">
                  {languages.map((lang, idx) => {
                    const colors = [
                      "bg-blue-500",
                      "bg-yellow-500",
                      "bg-purple-500",
                      "bg-emerald-500",
                      "bg-orange-500"
                    ];
                    return (
                      <div key={lang.name} className="flex justify-between items-center text-xs">
                        <span className="flex items-center gap-1.5 text-zinc-500 dark:text-zinc-400">
                          <span className={`h-2 w-2 rounded-full ${colors[idx % colors.length]}`} />
                          {lang.name}
                        </span>
                        <span className="font-semibold text-zinc-900 dark:text-zinc-50">{lang.percentage}%</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Topics card */}
            {repo.topics.length > 0 && (
              <div className="p-5 bg-white dark:bg-zinc-900/20 rounded-2xl border border-zinc-200/60 dark:border-zinc-800/80 shadow-sm flex flex-col gap-3">
                <h3 className="text-xs text-zinc-400 font-bold uppercase tracking-wider border-b border-zinc-100 dark:border-zinc-900 pb-2 flex items-center gap-1">
                  <Tag className="h-3.5 w-3.5" />
                  Topics
                </h3>
                
                <div className="flex flex-wrap gap-1.5 mt-1">
                  {repo.topics.map((topic) => (
                    <Link
                      key={topic}
                      href={`/projects?topic=${topic}`}
                      className="px-2 py-1 rounded-md text-[10px] font-bold bg-zinc-100 hover:bg-zinc-200 text-zinc-650 dark:bg-zinc-900 dark:hover:bg-zinc-800 dark:text-zinc-400 border border-zinc-200/20 dark:border-zinc-800/40 transition-colors"
                    >
                      #{topic}
                    </Link>
                  ))}
                </div>
              </div>
            )}

          </div>

        </div>

      </div>
    </div>
  );
}
