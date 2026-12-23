// Visitor counter backed by Upstash Redis (free tier).
// Set UPSTASH_REDIS_REST_URL and UPSTASH_REDIS_REST_TOKEN in Vercel → Settings → Environment Variables.
// Without them the footer shows your email instead of a count.
export const dynamic = "force-dynamic";

async function redis(cmd: string) {
  const url = process.env.UPSTASH_REDIS_REST_URL, token = process.env.UPSTASH_REDIS_REST_TOKEN;
  if (!url || !token) return null;
  const r = await fetch(`${url}/${cmd}`, { headers: { Authorization: `Bearer ${token}` }, cache: "no-store" });
  const j = await r.json();
  return Number(j.result) || null;
}
export async function GET() { return Response.json({ count: await redis("get/pg-visits").catch(() => null) }); }
export async function POST() { return Response.json({ count: await redis("incr/pg-visits").catch(() => null) }); }
