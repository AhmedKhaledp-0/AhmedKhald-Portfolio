// Run: node scripts/get-spotify-token.mjs <CLIENT_ID> <CLIENT_SECRET>
// 1. Add http://localhost:8888/callback to your Spotify app Redirect URIs
// 2. Run this script
// 3. Open the URL it prints in your browser, authorize
// 4. After redirect, copy the full URL from the address bar (it will fail to load)
// 5. Paste it here and press Enter

import { createServer } from "node:http";
import { createInterface } from "node:readline";

const [,, clientId, clientSecret] = process.argv;

if (!clientId || !clientSecret) {
  console.error("Usage: node scripts/get-spotify-token.mjs <CLIENT_ID> <CLIENT_SECRET>");
  process.exit(1);
}

const PORT = 8888;
const REDIRECT_URI = `http://localhost:${PORT}/callback`;
const scope = "user-read-currently-playing user-read-playback-state";

const authUrl = `https://accounts.spotify.com/authorize?` +
  `response_type=code&client_id=${clientId}&scope=${encodeURIComponent(scope)}` +
  `&redirect_uri=${encodeURIComponent(REDIRECT_URI)}`;

console.log("\n1. Add this Redirect URI to your Spotify app dashboard:");
console.log(`   ${REDIRECT_URI}\n`);
console.log("2. Open this URL in your browser and log in to Spotify:\n");
console.log(`   ${authUrl}\n`);
console.log("3. After authorizing, Spotify will try to redirect to localhost.");
console.log("   The page won't load — that's fine. Copy the FULL URL from your");
console.log("   browser's address bar and paste it below, then press Enter.\n");

const rl = createInterface({ input: process.stdin, output: process.stdout });
rl.question("Paste the redirect URL here: ", async (redirectUrl) => {
  rl.close();

  let code;
  try {
    const url = new URL(redirectUrl);
    code = url.searchParams.get("code");
    const err = url.searchParams.get("error");
    if (err) {
      console.error(`\nSpotify returned an error: ${err}`);
      process.exit(1);
    }
  } catch {
    console.error("\nInvalid URL. Make sure to copy the full address bar URL.");
    process.exit(1);
  }

  if (!code) {
    console.error("\nNo authorization code found in the URL.");
    process.exit(1);
  }

  try {
    const basic = Buffer.from(`${clientId}:${clientSecret}`).toString("base64");
    const tokenRes = await fetch("https://accounts.spotify.com/api/token", {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
        Authorization: `Basic ${basic}`,
      },
      body: new URLSearchParams({
        grant_type: "authorization_code",
        code,
        redirect_uri: REDIRECT_URI,
      }),
    });

    const data = await tokenRes.json();

    if (!tokenRes.ok) {
      console.error(`\nToken exchange failed: ${JSON.stringify(data)}`);
      process.exit(1);
    }

    console.log("\n=== SUCCESS! Add these to your Vercel env vars ===\n");
    console.log(`SPOTIFY_CLIENT_ID=${clientId}`);
    console.log(`SPOTIFY_CLIENT_SECRET=${clientSecret}`);
    console.log(`SPOTIFY_REFRESH_TOKEN=${data.refresh_token}\n`);
  } catch (err) {
    console.error(`\nError: ${err.message}`);
    process.exit(1);
  }
});
