export async function onRequestGet() {
  const upstream = await fetch("https://affiliate-tracker-nacoachings-projects.vercel.app/p.js", {
    cf: { cacheTtl: 300, cacheEverything: true },
  });
  const body = await upstream.text();
  return new Response(body, {
    status: upstream.status,
    headers: {
      "Content-Type": "application/javascript; charset=utf-8",
      "Cache-Control": "public, max-age=300",
    },
  });
}
