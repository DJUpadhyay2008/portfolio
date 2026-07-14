import { fetchAllRepositories } from "@/lib/github";
import ProjectsContainer from "@/components/ProjectsContainer";

export const revalidate = 3600; // Cache page for 1 hour in dev

export default async function ProjectsPage() {
  const repos = await fetchAllRepositories();
  
  return (
    <div className="flex flex-col min-h-screen py-10 sm:py-16 bg-zinc-50 dark:bg-black transition-colors">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 w-full flex-grow flex flex-col gap-8">
        
        {/* Page Header */}
        <div className="flex flex-col gap-2 max-w-2xl">
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-zinc-900 dark:text-zinc-50 font-sans">
            Projects
          </h1>
          <p className="text-sm sm:text-base text-zinc-500 dark:text-zinc-400 leading-relaxed">
            Explore my public repositories. Fully synchronized with GitHub, updated in real time upon new releases.
          </p>
        </div>

        {/* Client-side Search and Grid */}
        <ProjectsContainer initialRepos={repos} />

      </div>
    </div>
  );
}
