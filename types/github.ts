export interface Repository {
  id: number;
  name: string;
  fullName: string;
  description: string | null;
  htmlUrl: string;
  homepage: string | null;
  stars: number;
  forks: number;
  primaryLanguage: string | null;
  languages: Record<string, number>; // Maps language name to bytes of code
  topics: string[];
  license: string | null; // License name (e.g., "MIT License") or null
  createdAt: string;
  updatedAt: string;
  pushedAt: string;
  defaultBranch: string;
  readme: string | null; // Raw markdown string or null
  isPrivate: boolean;
}

export interface GithubProfile {
  username: string;
  name: string;
  avatarUrl: string;
  bio: string | null;
  location: string | null;
  blog: string | null;
  company: string | null;
  followers: number;
  following: number;
  publicRepos: number;
  totalStars: number;
  languages: { name: string; bytes: number; percentage: number }[];
  repoCount: number;
}
