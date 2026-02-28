export const LEAGUES = [
  "Premier League",
  "La Liga",
  "Serie A",
  "Bundesliga",
  "Ligue 1",
  "Eredivisie",
  "Primeira Liga",
] as const;

export type LeagueName = (typeof LEAGUES)[number];

export const LEAGUE_ABBREVS: Record<string, string> = {
  "Premier League": "EPL",
  "La Liga": "ESP",
  "Serie A": "ITA",
  Bundesliga: "GER",
  "Ligue 1": "FRA",
  Eredivisie: "NED",
  "Primeira Liga": "POR",
};

export const LEAGUE_COLORS: Record<string, string> = {
  "Premier League": "oklch(0.62 0.22 22)",
  "La Liga": "oklch(0.7 0.2 265)",
  "Serie A": "oklch(0.65 0.18 22)",
  Bundesliga: "oklch(0.82 0.18 85)",
  "Ligue 1": "oklch(0.62 0.22 250)",
  Eredivisie: "oklch(0.72 0.2 50)",
  "Primeira Liga": "oklch(0.7 0.2 140)",
};

export const LEAGUE_COLORS_CLASS: Record<string, string> = {
  "Premier League": "league-pl",
  "La Liga": "league-laliga",
  "Serie A": "league-seriea",
  Bundesliga: "league-bundesliga",
  "Ligue 1": "league-ligue1",
  Eredivisie: "league-eredivisie",
  "Primeira Liga": "league-primeira",
};

/** Format nanoseconds timestamp to readable date/time */
export function formatDateTime(ns: bigint): string {
  const ms = Number(ns) / 1_000_000;
  const date = new Date(ms);
  return date.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

export function formatTime(ns: bigint): string {
  const ms = Number(ns) / 1_000_000;
  const date = new Date(ms);
  return date.toLocaleTimeString("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
  });
}

export function formatDateTimeShort(ns: bigint): string {
  const ms = Number(ns) / 1_000_000;
  const date = new Date(ms);
  const datePart = date.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
  });
  const timePart = date.toLocaleTimeString("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
  });
  return `${datePart} ${timePart}`;
}

/** Get countdown string from future timestamp */
export function getCountdown(ns: bigint): string {
  const ms = Number(ns) / 1_000_000;
  const now = Date.now();
  const diff = ms - now;

  if (diff <= 0) return "Starting soon";

  const hours = Math.floor(diff / 3_600_000);
  const minutes = Math.floor((diff % 3_600_000) / 60_000);

  if (hours > 24) {
    const days = Math.floor(hours / 24);
    return `${days}d ${hours % 24}h`;
  }
  if (hours > 0) return `${hours}h ${minutes}m`;
  return `${minutes}m`;
}

export function getPollTotalVotes(options: Array<{ votes: bigint }>): number {
  return options.reduce((sum, o) => sum + Number(o.votes), 0);
}

export function getPollPercentage(votes: bigint, total: number): number {
  if (total === 0) return 0;
  return Math.round((Number(votes) / total) * 100);
}
