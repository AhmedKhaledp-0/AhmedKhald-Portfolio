import "dotenv/config";

export default async function handler(req, res) {
  const apiKey = process.env.LASTFM_API_KEY;
  const username = process.env.LASTFM_USER || "ahmedkhaledp-0";

  if (!apiKey) {
    return res.status(503).json({ error: "Last.fm not configured" });
  }

  try {
    const url = `https://ws.audioscrobbler.com/2.0/?method=user.getrecenttracks&user=${username}&api_key=${apiKey}&format=json&limit=1`;
    const lfmRes = await fetch(url);
    if (!lfmRes.ok) {
      return res.status(502).json({ error: "Last.fm API error" });
    }

    const data = await lfmRes.json();
    const track = data?.recenttracks?.track?.[0];

    if (!track) {
      return res.json({ isPlaying: false });
    }

    const isPlaying = track["@attr"]?.nowplaying === "true";

    res.setHeader("Access-Control-Allow-Origin", "*");
    res.setHeader("Cache-Control", "s-maxage=30, stale-while-revalidate");

    return res.json({
      isPlaying,
      title: track.name,
      artist: track.artist?.["#text"] ?? "",
      albumImageUrl:
        track.image?.find((i) => i.size === "large")?.["#text"] ||
        track.image?.find((i) => i.size === "extralarge")?.["#text"] ||
        track.image?.[0]?.["#text"] ||
        "",
      songUrl: track.url ?? "",
    });
  } catch (err) {
    console.error("Last.fm error:", err);
    return res.status(500).json({ error: "Internal error" });
  }
}
