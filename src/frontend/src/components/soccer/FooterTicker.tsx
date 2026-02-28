import { Zap } from "lucide-react";
import { useEffect, useState } from "react";
import type { Match } from "../../backend.d";
import { MatchStatus } from "../../backend.d";
import { useActor } from "../../hooks/useActor";
import { LEAGUE_COLORS } from "../../utils/soccerUtils";

function TickerItem({ match }: { match: Match }) {
  const isLive = match.status === MatchStatus.live;
  const leagueColor = LEAGUE_COLORS[match.league] ?? "oklch(0.6 0.01 265)";

  return (
    <span
      className="inline-flex items-center gap-2 px-6"
      style={{ borderLeft: `2px solid ${leagueColor}` }}
    >
      <span
        className="text-xs font-display font-semibold uppercase tracking-wide"
        style={{ color: leagueColor }}
      >
        {match.league}
      </span>
      <span className="text-sm font-display font-bold text-foreground">
        {match.homeTeam}
      </span>
      {match.status !== MatchStatus.upcoming ? (
        <span className="font-display font-black text-base tabular-nums text-live-green">
          {Number(match.homeScore)} – {Number(match.awayScore)}
        </span>
      ) : (
        <span className="text-muted-foreground text-sm">vs</span>
      )}
      <span className="text-sm font-display font-bold text-foreground">
        {match.awayTeam}
      </span>
      {isLive && (
        <span className="text-xs font-display font-black text-live-red animate-live">
          ● LIVE {match.matchMinute ? `${Number(match.matchMinute)}'` : ""}
        </span>
      )}
    </span>
  );
}

export function FooterTicker() {
  const { actor, isFetching } = useActor();
  const [matches, setMatches] = useState<Match[]>([]);

  const fetchMatches = async () => {
    if (!actor || isFetching) return;
    const [live, upcoming] = await Promise.all([
      actor.getLiveMatches(),
      actor.getUpcomingMatches(),
    ]);
    setMatches([...live, ...upcoming.slice(0, 8)]);
  };

  // biome-ignore lint/correctness/useExhaustiveDependencies: fetchMatches is inline, actor/isFetching are the deps
  useEffect(() => {
    fetchMatches();
    const id = setInterval(fetchMatches, 60_000);
    return () => clearInterval(id);
  }, [actor, isFetching]);

  if (matches.length === 0) return null;

  // Duplicate for seamless loop
  const doubled = [...matches, ...matches];

  return (
    <div
      className="border-t overflow-hidden"
      style={{
        background: "oklch(0.08 0.012 265)",
        borderColor: "oklch(0.2 0.02 265)",
      }}
      aria-label="Live European Scores ticker"
    >
      <div className="flex items-center">
        {/* Label */}
        <div
          className="shrink-0 flex items-center gap-2 px-4 py-3 z-10"
          style={{
            background: "oklch(0.08 0.012 265)",
            borderRight: "1px solid oklch(0.2 0.02 265)",
          }}
        >
          <Zap
            className="w-3.5 h-3.5 text-live-green shrink-0"
            fill="currentColor"
          />
          <span className="text-xs font-display font-black uppercase tracking-widest text-live-green whitespace-nowrap">
            Live Scores
          </span>
        </div>

        {/* Scrolling ticker */}
        <div className="overflow-hidden flex-1">
          <div className="ticker-inner py-3">
            {doubled.map((m, i) => (
              <TickerItem key={`${m.id}-${i}`} match={m} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
