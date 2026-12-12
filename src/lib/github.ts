interface GitHubRepo {
  name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  stargazers_count: number;
  language: string | null;
  topics: string[];
  fork: boolean;
  updated_at: string;
}

export async function fetchGitHubProjects(username: string) {
  const response = await fetch(
    `https://api.github.com/users/${encodeURIComponent(username)}/repos?per_page=100&sort=updated`,
    {
      headers: { Accept: "application/vnd.github+json" },
      next: { revalidate: 300 },
      signal: AbortSignal.timeout(5000),
    },
  );

  if (!response.ok) throw new Error(`GitHub returned ${response.status}`);
  const repos: GitHubRepo[] = await response.json();
  return repos.filter(repo => !repo.fork).map(repo => ({
    name: repo.name,
    description: repo.description ?? "",
    url: repo.html_url,
    homepage: repo.homepage,
    stars: repo.stargazers_count,
    language: repo.language ?? "",
    topics: repo.topics || [],
    updatedAt: repo.updated_at,
  }));
}
