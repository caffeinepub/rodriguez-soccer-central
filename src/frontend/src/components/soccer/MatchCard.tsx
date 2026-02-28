import { Clock } from "lucide-react";
import { motion } from "motion/react";
import type { Match } from "../../backend.d";
import { MatchStatus } from "../../backend.d";
import {
  formatDateTime,
  formatTime,
  getCountdown,
} from "../../utils/soccerUtils";
import { LeagueBadge, LeagueBar } from "./LeagueBadge";
import { LiveBadge } from "./LiveBadge";

interface MatchCardProps {
  match: Match;
  compact?: boolean;
}

export function MatchCard({ match, compact = false }: MatchCardProps) {
  const isLive = match.status === MatchStatus.live;
  const isFinished = match.status === MatchStatus.finished;
  const isUpcoming = match.status === MatchStatus.upcoming;

  return (
    <motion.article
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className={[
        "relative overflow-hidden rounded-lg border bg-card transition-all duration-200",
        isLive
          ? "border-live-red/30 shadow-glow-red hover:border-live-red/50"
          : "border-border hover:border-border/80",
        compact ? "p-3" : "p-4",
      ].join(" ")}
    >
      <LeagueBar league={match.league} />
      <div className={compact ? "pl-3" : "pl-3"}>
        {/* Header row */}
        <div className="flex items-center justify-between mb-2">
          <LeagueBadge league={match.league} />
          {isLive && <LiveBadge minute={match.matchMinute ?? undefined} />}
          {isUpcoming && (
            <span className="flex items-center gap-1 text-xs text-muted-foreground">
              <Clock className="w-3 h-3" />
              <span className="font-mono">
                {getCountdown(match.matchDateTime)}
              </span>
            </span>
          )}
          {isFinished && (
            <span className="text-xs text-muted-foreground">
              {formatDateTime(match.matchDateTime)}
            </span>
          )}
        </div>

        {/* Score row */}
        <div className="flex items-center justify-between gap-2">
          <span
            className={[
              "font-display font-bold truncate",
              compact ? "text-sm" : "text-base",
              isFinished && Number(match.homeScore) > Number(match.awayScore)
                ? "text-foreground"
                : "text-muted-foreground",
            ].join(" ")}
          >
            {match.homeTeam}
          </span>

          {!isUpcoming ? (
            <div
              className={[
                "flex items-center gap-1 shrink-0 font-display font-black tabular-nums",
                compact ? "text-lg" : "text-2xl",
                isLive ? "text-live-green" : "text-foreground",
              ].join(" ")}
            >
              <span>{Number(match.homeScore)}</span>
              <span className="text-muted-foreground mx-0.5">–</span>
              <span>{Number(match.awayScore)}</span>
            </div>
          ) : (
            <div className="shrink-0 text-sm text-muted-foreground font-mono">
              {formatTime(match.matchDateTime)}
            </div>
          )}

          <span
            className={[
              "font-display font-bold truncate text-right",
              compact ? "text-sm" : "text-base",
              isFinished && Number(match.awayScore) > Number(match.homeScore)
                ? "text-foreground"
                : "text-muted-foreground",
            ].join(" ")}
          >
            {match.awayTeam}
          </span>
        </div>

        {/* Goalscorers */}
        {!compact && isFinished && match.goalscorers.length > 0 && (
          <div className="mt-2 pt-2 border-t border-border">
            <p className="text-xs text-muted-foreground">
              {match.goalscorers
                .slice(0, 4)
                .map((g) => `${g.player} ${Number(g.minute)}'`)
                .join(" · ")}
              {match.goalscorers.length > 4 && " ..."}
            </p>
          </div>
        )}
      </div>
    </motion.article>
  );
}

/* ─── Skeleton ─────────────────────────────────────────────── */
export function MatchCardSkeleton() {
  return (
    <div className="rounded-lg border border-border bg-card p-4 animate-pulse">
      <div className="flex items-center justify-between mb-2">
        <div className="h-3 w-12 bg-muted rounded" />
        <div className="h-4 w-14 bg-muted rounded" />
      </div>
      <div className="flex items-center justify-between gap-2">
        <div className="h-4 w-24 bg-muted rounded" />
        <div className="h-7 w-16 bg-muted rounded" />
        <div className="h-4 w-24 bg-muted rounded" />
      </div>
    </div>
  );
}
