export type ShortenerState = "success" | "pending" | "reject";

export type ShortenerEvent = `shortener:${ShortenerState}`;

export type Shortening = { origin_url: string; shorten_url: string };

export type Shortenings = Shortening[];
