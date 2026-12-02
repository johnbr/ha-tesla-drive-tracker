/**
 * Card config parsing and validation.
 *
 * Import-free on purpose: `node --test` strips the types and runs this file
 * directly. Validation is strict: an unknown key or a wrong shape throws, so a
 * typo can't silently become the default.
 */

/** Keys Lovelace and the layout helpers write onto a card config. */
const FRAME_KEYS = new Set(["type", "view_layout", "layout_options", "grid_options", "visibility", "card_mod"]);

export const CARD_TYPE = "tesla-drive-tracker-card";
export const EDITOR_TYPE = "tesla-drive-tracker-card-editor";

export const MODELS = ["auto", "s", "3", "x", "y", "cybertruck"] as const;
export const ROOFS = ["auto", "glass", "body"] as const;
export const MARKER_STYLES = ["car", "arrow", "dot"] as const;
export const FOLLOWS = ["auto", "car", "fit", "off"] as const;
export const HUDS = ["full", "compact", "off"] as const;
/** `above` and `below` sit outside the map; `top` and `bottom` float over it. */
export const HUD_POSITIONS = ["below", "above", "top", "bottom"] as const;
export const UNITS = ["auto", "mi", "km"] as const;
export const WHEN_PARKED = ["map", "compact", "hide"] as const;
export const MAP_PROVIDERS = ["home_assistant", "google"] as const;
export const GOOGLE_MAP_TYPES = ["roadmap", "satellite", "hybrid", "terrain"] as const;
export const HUD_FIELDS = [
  "destination",
  "eta",
  "minutes",
  "distance",
  "speed",
  "battery",
  "arrival_battery",
  "traffic_delay",
] as const;

export type HudField = (typeof HUD_FIELDS)[number];

export interface CardConfig {
  entry_id?: string;
  model: (typeof MODELS)[number];
  color: string;
  roof: (typeof ROOFS)[number];
  image?: string;
  image_nose: number;
  marker_style: (typeof MARKER_STYLES)[number];
  marker_size: number;
  follow: (typeof FOLLOWS)[number];
  recenter_after: number;
  speed_zoom: boolean;
  height: number;
  /** Width over height. When set, the map keeps this shape and `height` is ignored. */
  aspect_ratio?: number;
  show_zones: boolean;
  show_route: boolean;
  route_color: string;
  show_trail: boolean;
  trail_color: string;
  trail_minutes?: number;
  hud: (typeof HUDS)[number];
  hud_fields: HudField[];
  hud_position: (typeof HUD_POSITIONS)[number];
  units: (typeof UNITS)[number];
  when_parked: (typeof WHEN_PARKED)[number];
  smooth_motion: boolean;
  map_provider: (typeof MAP_PROVIDERS)[number];
  google_api_key?: string;
  google_map_type: (typeof GOOGLE_MAP_TYPES)[number];
  show_traffic: boolean;
}

export const DEFAULTS: CardConfig = {
  model: "auto",
  color: "auto",
  roof: "auto",
  image_nose: 0,
  marker_style: "car",
  marker_size: 51,
  follow: "auto",
  recenter_after: 20,
  speed_zoom: true,
  height: 400,
  show_zones: false,
  show_route: true,
  route_color: "#1a73e8",
  show_trail: true,
  trail_color: "#9c6ade",
  hud: "full",
  hud_fields: ["destination", "eta", "minutes", "distance", "speed", "battery", "arrival_battery", "traffic_delay"],
  hud_position: "below",
  units: "auto",
  when_parked: "map",
  smooth_motion: true,
  map_provider: "home_assistant",
  google_map_type: "roadmap",
  show_traffic: false,
};

const HEX = /^#[0-9a-fA-F]{6}$/;

/**
 * Whether a picture may be used.
 *
 * Only this Home Assistant's own paths or https. A `data:` or `javascript:` URL,
 * or a protocol-relative `//host`, is refused.
 */
export function safeImage(url: string): boolean {
  if (url.startsWith("/")) return !url.startsWith("//") && !url.includes("\\");
  return /^https:\/\/[^\s]+$/.test(url);
}

function oneOf<T extends string>(key: string, value: unknown, options: readonly T[]): T {
  if (typeof value === "string" && (options as readonly string[]).includes(value)) return value as T;
  throw new Error(`${key} must be one of: ${options.join(", ")}`);
}

function aNumber(key: string, value: unknown, min: number, max: number): number {
  if (typeof value === "number" && Number.isFinite(value) && value >= min && value <= max) return value;
  throw new Error(`${key} must be a number from ${min} to ${max}`);
}

function aBoolean(key: string, value: unknown): boolean {
  if (typeof value === "boolean") return value;
  throw new Error(`${key} must be true or false`);
}

function aHex(key: string, value: unknown): string {
  if (typeof value === "string" && HEX.test(value)) return value;
  throw new Error(`${key} must be a colour like #1a73e8`);
}

const CHECKS: Record<string, (key: string, value: unknown) => unknown> = {
  entry_id: (key, value) => {
    if (typeof value === "string" && value) return value;
    throw new Error(`${key} must be a car's id`);
  },
  model: (key, value) => oneOf(key, value, MODELS),
  color: (key, value) => {
    // A hex, "auto", or one of Tesla's paint names, which are plain words.
    if (typeof value === "string" && /^(#[0-9a-fA-F]{6}|[A-Za-z]+)$/.test(value)) return value;
    throw new Error(`${key} must be auto, a paint name or a colour like #6d7276`);
  },
  roof: (key, value) => oneOf(key, value, ROOFS),
  image: (key, value) => {
    if (typeof value === "string" && safeImage(value)) return value;
    throw new Error(`${key} must be a path on this Home Assistant or an https URL`);
  },
  image_nose: (key, value) => aNumber(key, value, 0, 359),
  marker_style: (key, value) => oneOf(key, value, MARKER_STYLES),
  marker_size: (key, value) => aNumber(key, value, 24, 160),
  follow: (key, value) => oneOf(key, value, FOLLOWS),
  recenter_after: (key, value) => aNumber(key, value, 0, 600),
  speed_zoom: aBoolean,
  height: (key, value) => aNumber(key, value, 120, 1200),
  aspect_ratio: (key, value) => {
    const ratio = parseAspectRatio(value);
    if (ratio !== null) return ratio;
    throw new Error(`${key} must be a shape like 16:9, 1.2:1 or 50%`);
  },
  show_zones: aBoolean,
  show_route: aBoolean,
  route_color: aHex,
  show_trail: aBoolean,
  trail_color: aHex,
  trail_minutes: (key, value) => aNumber(key, value, 1, 1440),
  hud: (key, value) => oneOf(key, value, HUDS),
  hud_fields: (key, value) => {
    if (Array.isArray(value) && value.length) return value.map((item) => oneOf(key, item, HUD_FIELDS));
    throw new Error(`${key} must list at least one of: ${HUD_FIELDS.join(", ")}`);
  },
  hud_position: (key, value) => oneOf(key, value, HUD_POSITIONS),
  units: (key, value) => oneOf(key, value, UNITS),
  when_parked: (key, value) => oneOf(key, value, WHEN_PARKED),
  smooth_motion: aBoolean,
  map_provider: (key, value) => oneOf(key, value, MAP_PROVIDERS),
  google_api_key: (key, value) => {
    // It goes into a URL, so only the characters a Google key has.
    if (typeof value === "string" && /^[A-Za-z0-9_-]{20,100}$/.test(value)) return value;
    throw new Error(`${key} must be a Google Maps API key`);
  },
  google_map_type: (key, value) => oneOf(key, value, GOOGLE_MAP_TYPES),
  show_traffic: aBoolean,
};

/**
 * Width over height from the forms Home Assistant's own cards take: "16:9",
 * "16x9", "4/3", a bare ratio like "1.78", or "50%" for a height half the width.
 */
export function parseAspectRatio(value: unknown): number | null {
  const text = typeof value === "number" ? String(value) : typeof value === "string" ? value.trim() : "";
  const pair = /^(\d+(?:\.\d+)?)\s*[:x/]\s*(\d+(?:\.\d+)?)$/i.exec(text);
  const percent = /^(\d+(?:\.\d+)?)\s*%$/.exec(text);
  const ratio = pair
    ? Number(pair[1]) / Number(pair[2])
    : percent
      ? 100 / Number(percent[1])
      : /^\d+(?:\.\d+)?$/.test(text)
        ? Number(text)
        : NaN;
  // Wider than 4:1 or taller than 1:4 is a typo, not a map.
  return Number.isFinite(ratio) && ratio >= 0.25 && ratio <= 4 ? ratio : null;
}

/** Validate a dashboard's config, filling in what it leaves out. */
export function parseConfig(raw: unknown): CardConfig {
  if (typeof raw !== "object" || raw === null) throw new Error("Invalid configuration");
  const parsed: Record<string, unknown> = { ...DEFAULTS };
  for (const [key, value] of Object.entries(raw)) {
    if (FRAME_KEYS.has(key)) continue;
    const check = CHECKS[key];
    if (!check) throw new Error(`Unknown option: ${key}`);
    parsed[key] = check(key, value);
  }
  if (parsed.map_provider === "google" && !parsed.google_api_key) {
    throw new Error("map_provider: google needs a google_api_key");
  }
  return parsed as unknown as CardConfig;
}
