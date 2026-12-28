// រាប់អ្នកចូលមើល ដោយរក្សាទុកក្នុង Upstash Redis (Vercel > Storage)
const url = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
const token = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;

const ONLINE_MS = 2 * 60 * 1000;

module.exports = async (req, res) => {
  res.setHeader("Cache-Control", "no-store");
  if (req.method !== "POST") return res.status(405).json({ error: "POST only" });
  if (!url || !token) return res.status(503).json({ error: "Counter database is not connected" });

  const { id, ping } = req.body || {};
  if (!/^[0-9a-f]{32}$/.test(id)) return res.status(400).json({ error: "Bad id" });

  const now = Date.now();
  // ថ្ងៃតាមម៉ោងកម្ពុជា (UTC+7)
  const day = "visitors:" + new Date(now + 7 * 3600 * 1000).toISOString().slice(0, 10);

  try {
    const response = await fetch(url + "/pipeline", {
      method: "POST",
      headers: { Authorization: "Bearer " + token },
      body: JSON.stringify([
        ["PFADD", "visitors", id],
        ["PFADD", day, id],
        ["EXPIRE", day, 60 * 60 * 24 * 90],
        ["ZADD", "online", now, id],
        ["ZREMRANGEBYSCORE", "online", 0, now - ONLINE_MS],
        ["PFCOUNT", "visitors"],
        ["PFCOUNT", day],
        ["ZCARD", "online"],
        ping ? ["GET", "views"] : ["INCR", "views"],
      ]),
    });
    if (!response.ok) throw new Error("Redis " + response.status);
    const rows = await response.json();
    const failed = rows.find((r) => r.error);
    if (failed) throw new Error(failed.error);
    const [visitors, today, online, views] = rows.slice(5).map((r) => Number(r.result));
    res.status(200).json({ visitors, today, online, views });
  } catch (err) {
    console.error(err);
    res.status(502).json({ error: "Counter unavailable" });
  }
};
