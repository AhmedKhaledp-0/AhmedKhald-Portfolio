import { useEffect, useState } from "react";

interface GitHubUser {
  public_repos: number;
  followers: number;
  following: number;
  html_url: string;
}

interface Repo {
  stargazers_count: number;
}

const GitHubStats = () => {
  const [user, setUser] = useState<GitHubUser | null>(null);
  const [stars, setStars] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [userRes, reposRes] = await Promise.all([
          fetch("https://api.github.com/users/AhmedKhaledp-0"),
          fetch(
            "https://api.github.com/users/AhmedKhaledp-0/repos?per_page=100&sort=updated"
          ),
        ]);
        if (!userRes.ok || !reposRes.ok) throw new Error("Failed to fetch");
        const userData: GitHubUser = await userRes.json();
        const reposData: Repo[] = await reposRes.json();
        setUser(userData);
        const totalStars = reposData.reduce(
          (sum, r) => sum + r.stargazers_count,
          0
        );
        setStars(totalStars);
      } catch {
        setError(true);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) {
    return (
      <section
        id="github"
        aria-label="GitHub statistics"
        className="py-16 lg:py-24 bg-zinc-50 dark:bg-zinc-900"
      >
        <div className="container mx-auto px-4">
          <div className="flex justify-center items-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-zinc-900 dark:border-zinc-100" />
          </div>
        </div>
      </section>
    );
  }

  if (error || !user) return null;

  const stats = [
    { label: "Repositories", value: user.public_repos },
    { label: "Stars", value: stars },
    { label: "Followers", value: user.followers },
    { label: "Following", value: user.following },
  ];

  return (
    <section
      id="github"
      aria-label="GitHub statistics"
      className="relative py-16 lg:py-24 bg-zinc-50 dark:bg-zinc-900"
    >
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-2">
            <span className="text-zinc-900 dark:text-zinc-100">GitHub</span>{" "}
            <span className="text-zinc-700 dark:text-zinc-300">Stats</span>
          </h2>
          <p className="text-sm text-zinc-500 dark:text-zinc-400">
            Open source contributions and activity
          </p>
        </div>

        <div className="max-w-3xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {stats.map((stat) => (
              <a
                key={stat.label}
                href={user.html_url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col items-center text-center p-5 rounded-xl bg-white dark:bg-zinc-800/60 border border-zinc-200 dark:border-zinc-700/50 hover:border-zinc-400 dark:hover:border-zinc-500 transition-colors"
              >
                <span className="text-2xl font-bold text-zinc-900 dark:text-zinc-100 mb-1">
                  {stat.value}
                </span>
                <span className="text-xs text-zinc-500 dark:text-zinc-400">
                  {stat.label}
                </span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default GitHubStats;
