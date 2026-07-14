import { Repository, GithubProfile } from "@/types/github";

const GITHUB_USERNAME = process.env.GITHUB_USERNAME || "DJUpadhyay2008";
const GITHUB_TOKEN = process.env.GITHUB_TOKEN;

const headers: HeadersInit = {
  Accept: "application/vnd.github+json",
  "User-Agent": "duttupadhyay-portfolio",
  ...(GITHUB_TOKEN ? { Authorization: `Bearer ${GITHUB_TOKEN}` } : {}),
};

// Helper for fetching data with rate-limit and error handling
async function fetchGithub<T>(url: string): Promise<T> {
  const res = await fetch(url, {
    headers,
    next: { revalidate: 3600 }, // Cache for 1 hour during development
  });

  if (!res.ok) {
    if (res.status === 404) {
      throw new Error(`Not Found: ${url}`);
    }
    const rateLimitLimit = res.headers.get("x-ratelimit-limit");
    const rateLimitRemaining = res.headers.get("x-ratelimit-remaining");
    const rateLimitReset = res.headers.get("x-ratelimit-reset");
    
    console.error(
      `GitHub API error: ${res.status} ${res.statusText} for ${url}. ` +
      `Rate limit: ${rateLimitRemaining}/${rateLimitLimit}, Reset at ${rateLimitReset}`
    );
    throw new Error(`GitHub API error: ${res.statusText} (${res.status})`);
  }

  return res.json() as Promise<T>;
}

// Batch requests helper to control concurrency
async function batchPromises<T, R>(
  items: T[],
  batchSize: number,
  fn: (item: T) => Promise<R>
): Promise<R[]> {
  const results: R[] = [];
  for (let i = 0; i < items.length; i += batchSize) {
    const batch = items.slice(i, i + batchSize);
    const batchResults = await Promise.all(batch.map(fn));
    results.push(...batchResults);
  }
  return results;
}

export async function fetchGithubProfile(): Promise<GithubProfile> {
  const profileUrl = `https://api.github.com/users/${GITHUB_USERNAME}`;
  
  try {
    const profileData = await fetchGithub<any>(profileUrl);
    const repos = await fetchAllRepositoriesBrief();
    
    // Calculate total stars
    const totalStars = repos.reduce((acc, repo) => acc + (repo.stargazers_count || 0), 0);
    
    // Aggregate languages
    const languageTotals: Record<string, number> = {};
    let totalBytes = 0;
    
    repos.forEach((repo) => {
      if (repo.language) {
        languageTotals[repo.language] = (languageTotals[repo.language] || 0) + 1;
        totalBytes += 1;
      }
    });

    const languages = Object.entries(languageTotals)
      .map(([name, bytes]) => ({
        name,
        bytes,
        percentage: totalBytes > 0 ? Math.round((bytes / totalBytes) * 100) : 0,
      }))
      .sort((a, b) => b.bytes - a.bytes);

    return {
      username: profileData.login,
      name: profileData.name || profileData.login,
      avatarUrl: profileData.avatar_url,
      bio: profileData.bio,
      location: profileData.location,
      blog: profileData.blog,
      company: profileData.company,
      followers: profileData.followers,
      following: profileData.following,
      publicRepos: profileData.public_repos,
      totalStars,
      languages,
      repoCount: repos.length,
    };
  } catch (error) {
    console.error("Error fetching GitHub profile:", error);
    // Return a fallback profile in case of offline / rate limits
    return {
      username: GITHUB_USERNAME,
      name: "Dutt Upadhyay",
      avatarUrl: `https://github.com/${GITHUB_USERNAME}.png`,
      bio: "AI Engineer | B.Tech CSE Student",
      location: "India",
      blog: null,
      company: null,
      followers: 0,
      following: 0,
      publicRepos: 0,
      totalStars: 0,
      languages: [],
      repoCount: 0,
    };
  }
}

// Internal helper to get all repository objects without full details (README and language breakdowns)
async function fetchAllRepositoriesBrief(): Promise<any[]> {
  let page = 1;
  let repos: any[] = [];
  let hasMore = true;

  while (hasMore) {
    const url = `https://api.github.com/users/${GITHUB_USERNAME}/repos?per_page=100&page=${page}&sort=updated`;
    try {
      const pageRepos = await fetchGithub<any[]>(url);
      if (pageRepos.length === 0) {
        hasMore = false;
      } else {
        repos.push(...pageRepos);
        // If we got less than 100 items, we know it's the last page
        if (pageRepos.length < 100) {
          hasMore = false;
        } else {
          page++;
        }
      }
    } catch (error) {
      console.error(`Error fetching page ${page} of repositories:`, error);
      hasMore = false;
    }
  }

  // Filter out forks if required, but the spec says "Fetch every public repository"
  // Usually we want to keep forks, but we can prioritize owner repositories.
  return repos;
}

export async function fetchAllRepositories(): Promise<Repository[]> {
  try {
    const briefRepos = await fetchAllRepositoriesBrief();
    
    // Fetch details (languages and readme) in batches to respect rate limits
    const detailedRepos = await batchPromises(briefRepos, 5, async (repo) => {
      // 1. Fetch Languages
      let languages: Record<string, number> = {};
      if (repo.languages_url) {
        try {
          languages = await fetchGithub<Record<string, number>>(repo.languages_url);
        } catch (error) {
          console.warn(`Failed to fetch languages for repo ${repo.name}:`, error);
        }
      }

      // 2. Fetch README
      let readme: string | null = null;
      const readmeUrl = `https://api.github.com/repos/${GITHUB_USERNAME}/${repo.name}/readme`;
      try {
        const readmeData = await fetchGithub<{ content?: string; encoding?: string }>(readmeUrl);
        if (readmeData.content && readmeData.encoding === "base64") {
          // Strip whitespaces/newlines and decode
          const cleanBase64 = readmeData.content.replace(/\s/g, "");
          readme = Buffer.from(cleanBase64, "base64").toString("utf-8");
        }
      } catch (error) {
        // README might not exist (404), which is normal.
        // Don't log full warning for 404 to avoid build log clutter.
      }

      const repository: Repository = {
        id: repo.id,
        name: repo.name,
        fullName: repo.full_name,
        description: repo.description,
        htmlUrl: repo.html_url,
        homepage: repo.homepage,
        stars: repo.stargazers_count || 0,
        forks: repo.forks_count || 0,
        primaryLanguage: repo.language || null,
        languages,
        topics: repo.topics || [],
        license: repo.license ? repo.license.name : null,
        createdAt: repo.created_at,
        updatedAt: repo.updated_at,
        pushedAt: repo.pushed_at,
        defaultBranch: repo.default_branch || "main",
        readme,
        isPrivate: repo.private || false,
      };

      return repository;
    });

    // Sort by pushed date (most recently updated first)
    return detailedRepos.sort(
      (a, b) => new Date(b.pushedAt).getTime() - new Date(a.pushedAt).getTime()
    );
  } catch (error) {
    console.error("Error fetching all repositories:", error);
    return [];
  }
}
