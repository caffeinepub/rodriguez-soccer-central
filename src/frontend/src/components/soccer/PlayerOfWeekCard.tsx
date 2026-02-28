import { Star, Target, TrendingUp, Zap } from "lucide-react";
import type { PlayerOfTheWeek } from "../../backend.d";
import { LeagueBadge } from "./LeagueBadge";

interface PlayerOfWeekCardProps {
  player: PlayerOfTheWeek;
}

export function PlayerOfWeekCard({ player }: PlayerOfWeekCardProps) {
  const rating = player.rating;
  const ratingColor =
    rating >= 9
      ? "text-live-green"
      : rating >= 8
        ? "text-yellow-400"
        : "text-muted-foreground";

  return (
    <div className="rounded-xl border border-league-gold/30 bg-card overflow-hidden shadow-card relative">
      {/* Glow effect behind rating */}
      <div
        className="absolute -top-8 -right-8 w-32 h-32 rounded-full opacity-20 pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, oklch(0.82 0.18 85), transparent)",
        }}
        aria-hidden="true"
      />

      <div className="p-5">
        {/* Header */}
        <div className="flex items-center gap-2 mb-4">
          <div className="w-8 h-8 rounded-lg bg-league-gold/10 border border-league-gold/30 flex items-center justify-center">
            <Star className="w-4 h-4 text-league-gold" fill="currentColor" />
          </div>
          <div>
            <p className="text-xs text-league-gold uppercase tracking-wider font-display font-black">
              Player of the Week
            </p>
          </div>
        </div>

        {/* Player info */}
        <div className="flex items-start gap-4">
          {/* Avatar placeholder */}
          <div className="w-16 h-16 rounded-full bg-surf-2 border-2 border-league-gold/30 flex items-center justify-center shrink-0 text-2xl">
            ⚽
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="font-display font-black text-xl text-foreground leading-tight truncate">
              {player.name}
            </h3>
            <p className="text-sm text-muted-foreground">{player.club}</p>
            <div className="mt-1">
              <LeagueBadge league={player.league} showFull />
            </div>
          </div>
          {/* Rating */}
          <div className="shrink-0 text-right">
            <div
              className={`font-display font-black text-4xl leading-none ${ratingColor}`}
            >
              {rating.toFixed(1)}
            </div>
            <div className="text-xs text-muted-foreground mt-0.5 uppercase tracking-wider">
              Rating
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 gap-3 mt-4">
          <div className="rounded-lg bg-surf-2 border border-border p-3 flex items-center gap-2">
            <Target className="w-4 h-4 text-live-red shrink-0" />
            <div>
              <div className="font-display font-black text-xl text-foreground leading-none">
                {Number(player.goals)}
              </div>
              <div className="text-xs text-muted-foreground">Goals</div>
            </div>
          </div>
          <div className="rounded-lg bg-surf-2 border border-border p-3 flex items-center gap-2">
            <TrendingUp className="w-4 h-4 text-live-green shrink-0" />
            <div>
              <div className="font-display font-black text-xl text-foreground leading-none">
                {Number(player.assists)}
              </div>
              <div className="text-xs text-muted-foreground">Assists</div>
            </div>
          </div>
        </div>

        {/* Description */}
        {player.description && (
          <p className="mt-3 text-sm text-muted-foreground leading-relaxed line-clamp-3">
            {player.description}
          </p>
        )}
      </div>
    </div>
  );
}

export function PlayerOfWeekSkeleton() {
  return (
    <div className="rounded-xl border border-border bg-card p-5 animate-pulse">
      <div className="h-4 w-32 bg-muted rounded mb-4" />
      <div className="flex gap-4">
        <div className="w-16 h-16 rounded-full bg-muted shrink-0" />
        <div className="flex-1 space-y-2">
          <div className="h-5 w-32 bg-muted rounded" />
          <div className="h-3 w-20 bg-muted rounded" />
        </div>
        <div className="h-12 w-12 bg-muted rounded" />
      </div>
      <div className="grid grid-cols-2 gap-3 mt-4">
        <div className="h-16 bg-muted rounded-lg" />
        <div className="h-16 bg-muted rounded-lg" />
      </div>
    </div>
  );
}
