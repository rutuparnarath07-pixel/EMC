function getTalentApiUrl() {
  const baseUrl = (process.env.TALENT_API_BASE_URL || "").trim().replace(/\/+$/, "");
  if (!baseUrl) return null;
  return baseUrl.endsWith("/api/v1") ? baseUrl : `${baseUrl}/api/v1`;
}

function readRequestBody(req) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    req.on("data", (chunk) => chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk)));
    req.on("end", () => resolve(Buffer.concat(chunks)));
    req.on("error", reject);
  });
}

module.exports = async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Method not allowed." });
  }

  const apiRoot = getTalentApiUrl();
  if (!apiRoot) {
    return res.status(503).json({ error: "Talent Acquisition API is not configured." });
  }

  try {
    const body = await readRequestBody(req);
    const contentType = req.headers["content-type"];
    const upstream = await fetch(`${apiRoot}/career/applications`, {
      method: "POST",
      headers: {
        Accept: "application/json",
        ...(contentType ? { "Content-Type": contentType } : {}),
      },
      body,
    });
    const text = await upstream.text();
    res.status(upstream.status);
    res.setHeader("Content-Type", upstream.headers.get("content-type") || "application/json");
    res.setHeader("Cache-Control", "no-store");
    return res.send(text);
  } catch (error) {
    console.error("Career application proxy failed:", error);
    return res.status(502).json({ error: "Career service is temporarily unavailable." });
  }
};
