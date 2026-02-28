import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Archive, SortDesc } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { MatchCard, MatchCardSkeleton } from "../components/soccer/MatchCard";
import { useFinishedMatches } from "../hooks/useQueries";
import { LEAGUES } from "../utils/soccerUtils";

export function ResultsPage() {
  const [leagueFilter, setLeagueFilter] = useState<string>("all");
  const { data: finished, isLoading } = useFinishedMatches();

  const filtered = finished
    ? leagueFilter === "all"
      ? finished
      : finished.filter((m) => m.league === leagueFilter)
    : [];

  // Sort most recent first
  const sorted = [...filtered].sort(
    (a, b) => Number(b.matchDateTime) - Number(a.matchDateTime),
  );

  return (
    <main className="min-h-screen pt-20 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <Archive className="w-6 h-6 text-live-green" />
              <h1 className="font-display font-black text-3xl uppercase tracking-wide text-foreground">
                Results Archive
              </h1>
            </div>
            <p className="text-muted-foreground text-sm">
              Full results from past matches across Europe
            </p>
          </div>

          {/* Filter */}
          <div className="flex items-center gap-2">
            <SortDesc className="w-4 h-4 text-muted-foreground" />
            <Select value={leagueFilter} onValueChange={setLeagueFilter}>
              <SelectTrigger className="w-44 border-border bg-card text-sm font-display">
                <SelectValue placeholder="All Leagues" />
              </SelectTrigger>
              <SelectContent className="bg-card border-border">
                <SelectItem value="all" className="font-display font-semibold">
                  All Leagues
                </SelectItem>
                {LEAGUES.map((l) => (
                  <SelectItem
                    key={l}
                    value={l}
                    className="font-display font-semibold"
                  >
                    {l}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {["s1", "s2", "s3", "s4", "s5", "s6", "s7", "s8", "s9"].map((k) => (
              <MatchCardSkeleton key={k} />
            ))}
          </div>
        ) : sorted.length === 0 ? (
          <div className="rounded-xl border border-border bg-card/50 p-16 text-center">
            <div className="text-5xl mb-4" aria-hidden="true">
              📋
            </div>
            <p className="font-display font-bold text-xl text-muted-foreground">
              No results found
            </p>
            <p className="text-sm text-muted-foreground/70 mt-2">
              {leagueFilter !== "all"
                ? `No finished matches for ${leagueFilter}`
                : "No finished matches yet"}
            </p>
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
          >
            {sorted.map((m) => (
              <MatchCard key={m.id.toString()} match={m} />
            ))}
          </motion.div>
        )}

        {!isLoading && sorted.length > 0 && (
          <p className="text-center text-xs text-muted-foreground mt-8">
            Showing {sorted.length} result{sorted.length !== 1 ? "s" : ""}
            {leagueFilter !== "all" ? ` for ${leagueFilter}` : ""}
          </p>
        )}
      </div>
    </main>
  );
}
