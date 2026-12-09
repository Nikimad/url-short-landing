
const API_URL = "https://spoo.me/";

export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", ["POST"]);

    return res.status(405).json({
      error: "Method Not Allowed",
    });
  }

  try {
    const { url } = req.body ?? {};

    if (!url || typeof url !== "string") {
      return res.status(400).json({
        error: "URL is required",
      });
    }

    const trimmedUrl = url.trim();

    let parsedUrl;

    try {
      parsedUrl = new URL(trimmedUrl);
    } catch {
      return res.status(400).json({
        error: "Invalid URL",
      });
    }

    if (!["http:", "https:"].includes(parsedUrl.protocol)) {
      return res.status(400).json({
        error: "Only HTTP and HTTPS URLs are allowed",
      });
    }

    const response = await fetch(API_URL, {
      method: "POST",
      headers: {
        "Accept": "application/json",
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: new URLSearchParams({
        url: trimmedUrl,
      }),
    });

    const text = await response.text();

    if (!text) {
      return res.status(502).json({
        error: "Shortener returned an empty response",
        upstreamStatus: response.status,
      });
    }

    let data;

    try {
      data = JSON.parse(text);
    } catch {
      return res.status(502).json({
        error: "Invalid response from shortener",
        upstreamStatus: response.status,
      });
    }

    if (!response.ok) {
      return res.status(502).json({
        error: data.detail || data.message || "Shortening failed",
        upstreamStatus: response.status,
      });
    }

    if (!data.short_url) {
      return res.status(502).json({
        error: "Short URL not found in response",
      });
    }

    return res.status(200).json({
      shoten_url: data.short_url,
    });

  } catch {
    return res.status(500).json({
      error: "Internal Server Error",
    });
  }
}
