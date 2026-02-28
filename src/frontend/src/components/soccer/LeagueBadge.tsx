import { LEAGUE_ABBREVS, LEAGUE_COLORS } from "../../utils/soccerUtils";

interface LeagueBadgeProps {
  league: string;
  showFull?: boolean;
}

export function LeagueBadge({ league, showFull = false }: LeagueBadgeProps) {
  const color = LEAGUE_COLORS[league] ?? "oklch(0.6 0.01 265)";
  const abbrev = LEAGUE_ABBREVS[league] ?? league.substring(0, 3).toUpperCase();

  return (
    <span className="inline-flex items-center gap-1.5 text-xs font-display font-bold uppercase tracking-wider">
      <span
        className="inline-block w-2 h-2 rounded-sm shrink-0"
        style={{ background: color }}
        aria-hidden="true"
      />
      <span style={{ color }}>{showFull ? league : abbrev}</span>
    </span>
  );
}

interface LeagueBarProps {
  league: string;
}

export function LeagueBar({ league }: LeagueBarProps) {
  const color = LEAGUE_COLORS[league] ?? "oklch(0.6 0.01 265)";
  return (
    <div
      className="absolute left-0 top-0 bottom-0 w-[3px] rounded-l"
      style={{ background: color }}
      aria-hidden="true"
    />
  );
}
