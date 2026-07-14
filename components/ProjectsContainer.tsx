"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { Repository } from "@/types/github";
import { 
  Search, 
  Star, 
  GitFork, 
  ArrowUpRight, 
  Calendar, 
  Scale, 
  Globe 
} from "lucide-react";
import { Github } from "@/components/Icons";

interface ProjectsContainerProps {
  initialRepos: Repository[];
}

function getLanguageColor(lang: string | null): string {
  if (!lang) return "bg-zinc-400";
  const colors: Record<string, string> = {
    javascript: "bg-amber-400",
    typescript: "bg-blue-500",
    python: "bg-indigo-500",
    html: "bg-orange-600",
    css: "bg-violet-500",
    go: "bg-sky-400",
    rust: "bg-amber-700",
    java: "bg-red-500",
    c: "bg-zinc-600",
    "c++": "bg-pink-600",
    "c#": "bg-emerald-600",
    ruby: "bg-red-600",
    php: "bg-indigo-400",
    shell: "bg-lime-500",
    swift: "bg-orange-500",
    kotlin: "bg-purple-650",
  };
  return colors[lang.toLowerCase()] || "bg-zinc-400";
}

function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export default function ProjectsContainer({ initialRepos }: ProjectsContainerProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTopic, setSelectedTopic] = useState<string | null>(null);

  // 1. Get all unique topics with their occurrence count, sorted by popularity
  const topics = useMemo(() => {
    const counts: Record<string, number> = {};
    initialRepos.forEach((repo) => {
      repo.topics.forEach((topic) => {
        counts[topic] = (counts[topic] || 0) + 1;
      });
    });
    
    return Object.entries(counts)
      .sort((a, b) => b[1] - a[1]) // Sort by frequency
      .map(([topic]) => topic);
  }, [initialRepos]);

  // 2. Filter repositories based on search query and selected topic
  const filteredRepos = useMemo(() => {
    return initialRepos.filter((repo) => {
      // Topic match
      if (selectedTopic && !repo.topics.some((t) => t.toLowerCase() === selectedTopic.toLowerCase())) {
        return false;
      }
      
      // Search query match (name, description, topics)
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase();
        const matchesName = repo.name.toLowerCase().includes(query);
        const matchesDesc = repo.description?.toLowerCase().includes(query) || false;
        const matchesTopics = repo.topics.some((t) => t.toLowerCase().includes(query));
        
        return matchesName || matchesDesc || matchesTopics;
      }
      
      return true;
    });
  }, [initialRepos, searchQuery, selectedTopic]);

  return (
    <div className="flex flex-col gap-6">
      
      {/* Search and Filters bar */}
      <div className="flex flex-col md:flex-row gap-4 justify-between items-start md:items-center">
        {/* Search Input */}
        <div className="relative w-full md:w-80">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-400" />
          <input
            type="text"
            placeholder="Search projects by name, topic..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 text-sm bg-white dark:bg-zinc-900 rounded-lg border border-zinc-200 dark:border-zinc-800/80 focus:border-zinc-300 dark:focus:border-zinc-700 outline-none transition-colors placeholder:text-zinc-400 text-zinc-900 dark:text-zinc-50"
          />
        </div>

        {/* Dynamic Topic Filters */}
        {topics.length > 0 && (
          <div className="w-full overflow-x-auto no-scrollbar py-1">
            <div className="flex space-x-2">
              <button
                onClick={() => setSelectedTopic(null)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-colors border ${
                  selectedTopic === null
                    ? "bg-zinc-900 text-white border-zinc-900 dark:bg-zinc-50 dark:text-zinc-900 dark:border-zinc-50"
                    : "bg-white text-zinc-600 border-zinc-200 hover:bg-zinc-50 dark:bg-zinc-900/50 dark:text-zinc-450 dark:border-zinc-800/80 dark:hover:bg-zinc-900"
                }`}
              >
                All
              </button>
              {topics.slice(0, 10).map((topic) => (
                <button
                  key={topic}
                  onClick={() => setSelectedTopic(selectedTopic === topic ? null : topic)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-colors border ${
                    selectedTopic === topic
                      ? "bg-zinc-900 text-white border-zinc-900 dark:bg-zinc-50 dark:text-zinc-900 dark:border-zinc-50"
                      : "bg-white text-zinc-600 border-zinc-200 hover:bg-zinc-50 dark:bg-zinc-900/50 dark:text-zinc-400 dark:border-zinc-800/80 dark:hover:bg-zinc-900"
                  }`}
                >
                  #{topic}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Grid count summary */}
      <div className="flex justify-between items-center text-xs text-zinc-400 dark:text-zinc-505">
        <span>
          Showing {filteredRepos.length} of {initialRepos.length} projects
        </span>
      </div>

      {/* Project Cards Grid */}
      {filteredRepos.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-16 text-center border border-dashed border-zinc-200 dark:border-zinc-800 rounded-xl bg-white dark:bg-zinc-900/20">
          <p className="text-zinc-400 dark:text-zinc-500 font-medium mb-1">No projects match your search.</p>
          <button 
            onClick={() => { setSearchQuery(""); setSelectedTopic(null); }}
            className="text-xs font-semibold text-zinc-900 hover:underline dark:text-zinc-50"
          >
            Clear filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredRepos.map((repo) => (
            <div
              key={repo.id}
              className="group flex flex-col p-5 bg-white dark:bg-zinc-900/20 rounded-2xl border border-zinc-200/60 dark:border-zinc-800/80 hover:border-zinc-300 dark:hover:border-zinc-700/80 transition-all shadow-sm flex-grow justify-between"
            >
              <div className="space-y-4">
                {/* Header */}
                <div className="flex justify-between items-start gap-4">
                  <h3 className="font-bold text-lg text-zinc-900 dark:text-zinc-100 group-hover:text-zinc-700 dark:group-hover:text-zinc-300 transition-colors line-clamp-1">
                    {repo.name}
                  </h3>
                  <div className="flex items-center gap-2.5 text-zinc-400 dark:text-zinc-500 text-xs flex-shrink-0">
                    <span className="flex items-center gap-0.5">
                      <Star className="h-3.5 w-3.5" />
                      {repo.stars}
                    </span>
                    <span className="flex items-center gap-0.5">
                      <GitFork className="h-3.5 w-3.5" />
                      {repo.forks}
                    </span>
                  </div>
                </div>

                {/* Description */}
                <p className="text-xs sm:text-sm text-zinc-500 dark:text-zinc-400 line-clamp-3 leading-relaxed min-h-[4.2rem]">
                  {repo.description || "No description provided."}
                </p>

                {/* Topics */}
                {repo.topics.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 h-[3.25rem] overflow-hidden">
                    {repo.topics.slice(0, 5).map((topic) => (
                      <span
                        key={topic}
                        className="px-2 py-0.5 rounded-md text-[9px] font-bold bg-zinc-100 text-zinc-600 dark:bg-zinc-900 dark:text-zinc-400 border border-zinc-200/30 dark:border-zinc-800/30"
                      >
                        {topic}
                      </span>
                    ))}
                  </div>
                )}

                {/* Metadata */}
                <div className="flex flex-wrap gap-y-2 items-center gap-x-4 pt-3 border-t border-zinc-100 dark:border-zinc-900 text-xs text-zinc-400 dark:text-zinc-500">
                  {/* Language */}
                  <span className="flex items-center gap-1.5 font-medium">
                    <span className={`h-2.5 w-2.5 rounded-full ${getLanguageColor(repo.primaryLanguage)}`} />
                    {repo.primaryLanguage || "Plain Text"}
                  </span>
                  
                  {/* License */}
                  {repo.license && (
                    <span className="flex items-center gap-1.5 max-w-[120px] truncate">
                      <Scale className="h-3.5 w-3.5 flex-shrink-0" />
                      {repo.license}
                    </span>
                  )}
                  
                  {/* Updated At */}
                  <span className="flex items-center gap-1.5 ml-auto">
                    <Calendar className="h-3.5 w-3.5 flex-shrink-0" />
                    {formatDate(repo.pushedAt)}
                  </span>
                </div>
              </div>

              {/* Actions */}
              <div className="flex gap-2.5 mt-5">
                <Link
                  href={`/projects/${repo.name}`}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-semibold text-zinc-900 dark:text-zinc-50 bg-zinc-100 hover:bg-zinc-200 dark:bg-zinc-900/60 dark:hover:bg-zinc-900 rounded-lg transition-colors border border-zinc-200/50 dark:border-zinc-850"
                >
                  View Details
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
                <a
                  href={repo.htmlUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-2 rounded-lg bg-white hover:bg-zinc-50 dark:bg-zinc-900/30 dark:hover:bg-zinc-900 text-zinc-500 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-100 transition-colors border border-zinc-200 dark:border-zinc-850"
                  aria-label="View Source on GitHub"
                >
                  <Github className="h-4 w-4" />
                </a>
                {repo.homepage && (
                  <a
                    href={repo.homepage}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3 py-2 rounded-lg bg-white hover:bg-zinc-50 dark:bg-zinc-900/30 dark:hover:bg-zinc-900 text-zinc-500 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-100 transition-colors border border-zinc-200 dark:border-zinc-850"
                    aria-label="View Live Website"
                  >
                    <Globe className="h-4 w-4" />
                  </a>
                )}
              </div>

            </div>
          ))}
        </div>
      )}
    </div>
  );
}
