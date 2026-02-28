import { Radio } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import type { Match } from "../backend.d";
import { MatchStatus } from "../backend.d";
import { LeagueBadge } from "../components/soccer/LeagueBadge";
import { MatchCard, MatchCardSkeleton } from "../components/soccer/MatchCard";
import { useAllMatches } from "../hooks/useQueries";
import { LEAGUES } from "../utils/soccerUtils";

const ALL_LEAGUES = ["All", ...LEAGUES] as const;
type FilterLeague = (typeof ALL_LEAGUES)[number];

function groupMatchesByLeague(matches: Match[]) {
  const map = new Map<string, Match[]>();
  for (const m of matches) {
    const arr = map.get(m.league) ?? [];
    arr.push(m);
    map.set(m.league, arr);
  }
  return map;
}

function sortMatches(matches: Match[]): Match[] {
  const order = { live: 0, upcoming: 1, finished: 2 };
  return [...matches].sort((a, b) => order[a.status] - order[b.status]);
}

export function LiveScoresPage() {
  const [league, setLeague] = useState<FilterLeague>("All");
  const { data: allMatches, isLoading } = useAllMatches();

  const filtered = allMatches
    ? league === "All"
      ? allMatches
      : allMatches.filter((m) => m.league === league)
    : [];

  const grouped = groupMatchesByLeague(filtered);
  const leagueKeys = Array.from(grouped.keys());

  // Sort leagues: ones with live matches first
  leagueKeys.sort((a, b) => {
    const aHasLive = grouped.get(a)?.some((m) => m.status === MatchStatus.live)
      ? 0
      : 1;
    const bHasLive = grouped.get(b)?.some((m) => m.status === MatchStatus.live)
      ? 0
      : 1;
    return aHasLive - bHasLive;
  });

  return (
    <main className="min-h-screen pt-20 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <Radio className="w-6 h-6 text-live-green" />
            <h1 className="font-display font-black text-3xl uppercase tracking-wide text-foreground">
              Live Scores
            </h1>
          </div>
          <p className="text-muted-foreground text-sm font-body">
            Live, upcoming and today's results from Europe's top leagues
          </p>
        </div>

        {/* League filter tabs */}
        <div className="overflow-x-auto no-scrollbar mb-8">
          <div className="flex items-center gap-2 pb-2 w-max">
            {ALL_LEAGUES.map((l) => (
              <button
                type="button"
                key={l}
                onClick={() => setLeague(l)}
                className={[
                  "px-4 py-2 rounded-lg text-sm font-display font-semibold uppercase tracking-wider transition-all whitespace-nowrap",
                  league === l
                    ? "bg-live-green/20 text-live-green border border-live-green/40"
                    : "border border-border text-muted-foreground hover:border-border/80 hover:text-foreground",
                ].join(" ")}
              >
                {l}
              </button>
            ))}
          </div>
        </div>

        {isLoading ? (
          <div className="space-y-8">
            {["g1", "g2", "g3"].map((gk) => (
              <div key={gk}>
                <div className="h-4 w-32 bg-muted rounded mb-4" />
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {["s1", "s2", "s3"].map((sk) => (
                    <MatchCardSkeleton key={sk} />
                  ))}
                </div>
              </div>
            ))}
          </div>
        ) : leagueKeys.length === 0 ? (
          <div className="rounded-xl border border-border bg-card/50 p-16 text-center">
            <div className="text-5xl mb-4" aria-hidden="true">
              ⚽
            </div>
            <p className="font-display font-bold text-xl text-muted-foreground">
              No matches found
            </p>
            <p className="text-sm text-muted-foreground/70 mt-2">
              {league !== "All"
                ? `No matches for ${league}`
                : "Check back soon!"}
            </p>
          </div>
        ) : (
          <div className="space-y-10">
            {leagueKeys.map((leagueName) => {
              const matches = sortMatches(grouped.get(leagueName) ?? []);
              const liveCount = matches.filter(
                (m) => m.status === MatchStatus.live,
              ).length;

              return (
                <section
                  key={leagueName}
                  aria-labelledby={`league-${leagueName}`}
                >
                  <div className="flex items-center gap-3 mb-4 pb-3 border-b border-border">
                    <LeagueBadge league={leagueName} showFull />
                    {liveCount > 0 && (
                      <span className="text-xs font-display font-bold text-live-red animate-live">
                        ● {liveCount} LIVE
                      </span>
                    )}
                  </div>
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
                  >
                    {matches.map((m) => (
                      <MatchCard key={m.id.toString()} match={m} />
                    ))}
                  </motion.div>
                </section>
              );
            })}
          </div>
        )}
      </div>
    </main>
  );
}
