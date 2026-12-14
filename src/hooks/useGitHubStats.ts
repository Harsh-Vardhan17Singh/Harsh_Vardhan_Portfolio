import { useEffect, useState } from 'react';

interface GitHubStats {
  publicRepos: number;
  followers: number;
}

const CACHE_KEY = 'hvs-github-stats-v1';

export function useGitHubStats(username = 'Harsh-Vardhan17Singh') {
  const [stats, setStats] = useState<GitHubStats | null>(() => {
    if (typeof window === 'undefined') return null;
    try {
      const cached = sessionStorage.getItem(CACHE_KEY);
      return cached ? (JSON.parse(cached) as GitHubStats) : null;
    } catch {
      return null;
    }
  });

  useEffect(() => {
    if (stats) return;
    const controller = new AbortController();

    fetch(`https://api.github.com/users/${username}`, {
      signal: controller.signal,
      headers: { Accept: 'application/vnd.github+json' },
    })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data && typeof data.public_repos === 'number') {
          const next: GitHubStats = {
            publicRepos: data.public_repos,
            followers: data.followers ?? 0,
          };
          setStats(next);
          try {
            sessionStorage.setItem(CACHE_KEY, JSON.stringify(next));
          } catch {
            // Ignore storage errors
          }
        }
      })
      .catch(() => {
        // Silent fallback when offline or rate-limited
      });

    return () => controller.abort();
  }, [stats, username]);

  return stats;
}
