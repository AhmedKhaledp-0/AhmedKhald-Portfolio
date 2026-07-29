import { useEffect, useState } from "react";

const API_URL = import.meta.env.VITE_SPOTIFY_API_URL || "";

interface NowPlayingData {
  isPlaying: boolean;
  title?: string;
  artist?: string;
  albumImageUrl?: string;
  songUrl?: string;
}

const NowPlayingBadge = () => {
  const [data, setData] = useState<NowPlayingData | null>(null);
  useEffect(() => {
    if (!API_URL) return;

    let cancelled = false;
    let interval: ReturnType<typeof setInterval>;

    const fetchNowPlaying = async () => {
      try {
        const res = await fetch(API_URL);
        if (!res.ok) return;
        const json: NowPlayingData = await res.json();
        if (cancelled) return;
        setData(json);
      } catch {
        //
      }
    };

    fetchNowPlaying();
    interval = setInterval(fetchNowPlaying, 30000);

    return () => {
      cancelled = true;
      clearInterval(interval);
    };
  }, []);

  if (!data || !data.title) return null;

  return (
    <a
      href={data.songUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-zinc-200 dark:border-zinc-700/50 bg-zinc-100/80 dark:bg-zinc-800/80 text-zinc-600 dark:text-zinc-400 hover:bg-zinc-200 dark:hover:bg-zinc-700 transition-colors text-xs"
    >
      {data.albumImageUrl && (
        <img
          src={data.albumImageUrl}
          alt=""
          className="w-5 h-5 rounded object-cover"
        />
      )}
      <span className="font-medium text-zinc-500 dark:text-zinc-400 truncate max-w-[80px] sm:max-w-[120px]">
        {data.title}
      </span>
      <span className="text-zinc-400 dark:text-zinc-500 hidden sm:inline truncate max-w-[80px]">
        &middot; {data.artist}
      </span>
    </a>
  );
};

export default NowPlayingBadge;
