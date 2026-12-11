// lib/programAttributeGradient.ts
//
// Maps a programAttributes value (e.g. "Best Location", "Fast Offer",
// "100% Placement Assistance") to one of a fixed set of gradients.
//
// IMPORTANT: this is deterministic, not random-per-render — the same tag
// text always resolves to the same gradient (via a stable string hash),
// so "Best Location" looks identical on every card, every reload, for
// every user. If it picked randomly on each render, the same tag would
// flicker between colors as cards re-render, and different tags could
// coincidentally end up sharing a color on one screen and not another.
export function getProgramTypeStyle(type: string | null | undefined) {
  switch (type?.trim().toLowerCase()) {
    case "elite":
      return {
        background: "linear-gradient(87.17deg, #ffd270 0.98%, #c5913b 33.59%, #d79615 62%, #E69909 97.87%)",
        fold: "#CBA800",
        text: "#fff",
        icon: "/university/crown.svg",
        headerBackground: "url('/university/Elite.svg') center/cover no-repeat",
        borderGradient: 'linear-gradient(#fff, #fff) padding-box, linear-gradient(180deg, #E2BC01 0%, #F1C901 100%) border-box'
      };

    case "premium":
      return {
        background: "linear-gradient(90deg, #6B8AFF 0%, #0065FF 100%)",
        fold: "#0044AF",
        text: "#fff",
        icon: "/university/Star.svg",
        headerBackground: "url('/university/Premium.svg') center/cover no-repeat",
        borderGradient: 'linear-gradient(#fff, #fff) padding-box, linear-gradient(180deg, #8FD0FF 0%, #52ADEF 100%) border-box'
      };

    case "featured":
      return {
        background: "linear-gradient(90deg, #FF9A51 0%, #F2802D 100%)",
        fold: "#D35800",
        text: "#fff",
        icon: "/university/featured.svg",
        headerBackground: "url('/university/featured-bg.svg') center/cover no-repeat",
        borderGradient: 'linear-gradient(#fff, #fff) padding-box, linear-gradient(180deg, #F6B47A 0%, #DC7923 100%) border-box'
      };

    default:
      return null;
  }
}

const GRADIENTS = [
  "linear-gradient(90deg, #FE8E83 0%, #EE775D 100%)",
  "linear-gradient(90deg, #1FD072 0%, #06A24F 100%)",
  "linear-gradient(90deg, #4AC3D3 0%, #37AEB4 100%)",
  "linear-gradient(90deg, #A18FFF 0%, #8170DB 100%)",
  "linear-gradient(90deg, #2F6EF5 0%, #0047B7 100%)",
];

// One fold color per gradient, same index.
const FOLD_COLORS = ["#DA6850", "#007537", "#01878D", "#4E3CAF", "#00339F"];

// One text color per gradient, same index.
const TEXT_COLORS = ["#fff", "#fff", "#fff", "#fff", "#fff"];

// Index of the blue gradient in the arrays above — used to force specific
// tags (like "Gedu") to always render blue, regardless of hash outcome.
const BLUE_INDEX = 4;

// Tags that must always use the blue gradient, no matter what the hash
// would normally produce. Match on lowercase, trimmed value.
const FORCED_BLUE_TAGS = ["gedu"];

function hashString(value: string): number {
  let hash = 5381;
  for (let i = 0; i < value.length; i++) {
    hash = (hash * 33) ^ value.charCodeAt(i);
  }
  return Math.abs(hash);
}

function attributeIndex(attribute: string): number {
  const normalized = attribute.trim().toLowerCase();

  if (FORCED_BLUE_TAGS.includes(normalized)) {
    return BLUE_INDEX;
  }

  // Exclude the blue index so non-Gedu tags never land on blue by chance
  const nonBlueIndices = GRADIENTS
    .map((_, i) => i)
    .filter((i) => i !== BLUE_INDEX);

  const hashIndex = hashString(normalized) % nonBlueIndices.length;
  return nonBlueIndices[hashIndex];
}

export function getAttributeGradient(attribute: string | null | undefined): string {
  if (!attribute) return GRADIENTS[0];
  return GRADIENTS[attributeIndex(attribute)];
}

export function getAttributeFoldColor(attribute: string | null | undefined): string {
  if (!attribute) return FOLD_COLORS[0];
  return FOLD_COLORS[attributeIndex(attribute)];
}

export function getAttributeTextColor(attribute: string | null | undefined): string {
  if (!attribute) return TEXT_COLORS[0];
  return TEXT_COLORS[attributeIndex(attribute)];
}