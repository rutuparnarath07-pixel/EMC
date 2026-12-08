function getTalentApiUrl() {
  const baseUrl = (process.env.TALENT_API_BASE_URL || "").trim().replace(/\/+$/, "");
  if (!baseUrl) return null;
  return baseUrl.endsWith("/api/v1") ? baseUrl : `${baseUrl}/api/v1`;
}

module.exports = async function handler(req, res) {
  if (req.method !== "GET") {
    res.setHeader("Allow", "GET");
    return res.status(405).json({ error: "Method not allowed." });
  }

  const apiRoot = getTalentApiUrl();
  if (!apiRoot) {
    return res.status(503).json({ error: "Talent Acquisition API is not configured." });
  }

  const query = new URLSearchParams();
  for (const [key, value] of Object.entries(req.query || {})) {
    if (Array.isArray(value)) value.forEach((item) => query.append(key, item));
    else if (value !== undefined) query.append(key, String(value));
  }
  const suffix = query.toString() ? `?${query.toString()}` : "";

  try {
    const upstream = await fetch(`${apiRoot}/career/openings${suffix}`, {
      headers: { Accept: "application/json" },
    });
    const text = await upstream.text();
    res.status(upstream.status);
    res.setHeader("Content-Type", upstream.headers.get("content-type") || "application/json");
    res.setHeader("Cache-Control", "no-store");
    return res.send(text);
  } catch (error) {
    console.error("Career openings proxy failed:", error);
    return res.status(502).json({ error: "Career service is temporarily unavailable." });
  }
};
