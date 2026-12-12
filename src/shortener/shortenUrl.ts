export async function shortenUrl(
  url: string
): Promise<{ error: string } | { origin_url: string; shorten_url: string }> {
  const trimmedUrl = url.trim();

  if (!trimmedUrl) {
    return { error: "Please add a link" };
  }

  try {
    new URL(trimmedUrl);
  } catch {
    return { error: "Invalid URL" };
  }

  const response = await fetch("/api/shorten", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ url: trimmedUrl })
  });

  const data: { shoten_url?: string; error?: string } = await response.json();

  if (!response.ok || !data.shoten_url) {
    return { error: data.error ?? "Something went wrong" };
  }

  return { origin_url: trimmedUrl, shorten_url: data.shoten_url };
}
