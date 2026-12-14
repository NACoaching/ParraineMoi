export async function onRequestOptions() {
  return new Response(null, {
    status: 204,
    headers: {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
    },
  });
}

export async function onRequestPost(context) {
  const { request } = context;
  const body = await request.text();
  const cf = request.cf || {};

  const headers = {
    "Content-Type": "application/json",
    "User-Agent": request.headers.get("user-agent") || "",
    "Accept-Language": request.headers.get("accept-language") || "",
    "x-proxy-client-ip": request.headers.get("cf-connecting-ip") || "",
    "x-proxy-country": cf.country || request.headers.get("cf-ipcountry") || "",
    "x-proxy-city": cf.city ? encodeURIComponent(cf.city) : "",
    "x-proxy-asn": cf.asn ? String(cf.asn) : "",
  };

  const upstream = await fetch("https://affiliate-tracker-nacoachings-projects.vercel.app/api/track", {
    method: "POST",
    headers,
    body,
  });

  return new Response(await upstream.text(), {
    status: upstream.status,
    headers: { "Content-Type": "application/json" },
  });
}
