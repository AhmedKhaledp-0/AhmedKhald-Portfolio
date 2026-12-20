import "dotenv/config";

const API_BASE = "https://ws.audioscrobbler.com/2.0";

async function fetchTop(method, username, apiKey, limit = 10, period = "7day") {
  const url = `${API_BASE}/?method=${method}&user=${username}&api_key=${apiKey}&format=json&period=${period}&limit=${limit}`;
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Last.fm ${method} failed`);
  const data = await res.json();
  return data;
}

export default async function handler(req, res) {
  const apiKey = process.env.LASTFM_API_KEY;
  const username = process.env.LASTFM_USER || "ahmedkhaledp-0";

  if (!apiKey) {
    return res.status(503).json({ error: "Last.fm not configured" });
  }

  try {
    const [artistsData, tracksData, albumsData] = await Promise.all([
      fetchTop("user.gettopartists", username, apiKey, 10, "7day"),
      fetchTop("user.gettoptracks", username, apiKey, 10, "7day"),
      fetchTop("user.gettopalbums", username, apiKey, 10, "7day"),
    ]);

    const mapItem = (item) => ({
      name: item.name,
      playCount: parseInt(item.playcount, 10),
      url: item.url,
      image:
        item.image?.find((i) => i.size === "large")?.["#text"] ||
        item.image?.find((i) => i.size === "extralarge")?.["#text"] ||
        item.image?.[0]?.["#text"] ||
        "",
      artist: item.artist?.["#text"] || (item.artist?.name),
    });

    res.setHeader("Access-Control-Allow-Origin", "*");
    res.setHeader("Cache-Control", "s-maxage=3600, stale-while-revalidate");

    return res.json({
      artists: (artistsData?.topartists?.artist || []).map(mapItem),
      tracks: (tracksData?.toptracks?.track || []).map(mapItem),
      albums: (albumsData?.topalbums?.album || []).map(mapItem),
    });
  } catch (err) {
    console.error("Last.fm top error:", err);
    return res.status(500).json({ error: "Internal error" });
  }
}
