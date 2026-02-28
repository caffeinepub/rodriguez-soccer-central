import { Skeleton } from "@/components/ui/skeleton";
import { ChevronDown, ChevronUp, Trophy } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { useLeagueTable } from "../hooks/useQueries";
import { LEAGUES } from "../utils/soccerUtils";

function TableView({ league }: { league: string }) {
  const { data: entries, isLoading } = useLeagueTable(league);
  const [expandedRow, setExpandedRow] = useState<string | null>(null);

  if (isLoading) {
    return (
      <div className="space-y-2">
        {["s1", "s2", "s3", "s4", "s5", "s6", "s7", "s8", "s9", "s10"].map(
          (k) => (
            <Skeleton key={k} className="h-10 w-full bg-muted rounded" />
          ),
        )}
      </div>
    );
  }

  if (!entries || entries.length === 0) {
    return (
      <div className="rounded-xl border border-border bg-card/50 p-12 text-center">
        <div className="text-4xl mb-3" aria-hidden="true">
          📊
        </div>
        <p className="font-display font-semibold text-muted-foreground">
          No table data for {league}
        </p>
      </div>
    );
  }

  // Sort by points, then goal difference
  const sorted = [...entries].sort((a, b) => {
    const ptsDiff = Number(b.record.points) - Number(a.record.points);
    if (ptsDiff !== 0) return ptsDiff;
    return Number(b.record.goalDifference) - Number(a.record.goalDifference);
  });

  const totalTeams = sorted.length;

  return (
    <div className="overflow-x-auto rounded-xl border border-border bg-card shadow-card">
      <table className="w-full min-w-[600px]">
        <thead>
          <tr className="border-b border-border text-xs font-display font-black uppercase tracking-wider text-muted-foreground">
            <th className="text-left p-3 w-8">#</th>
            <th className="text-left p-3">Team</th>
            <th className="text-center p-3 w-10">P</th>
            <th className="text-center p-3 w-10">W</th>
            <th className="text-center p-3 w-10">D</th>
            <th className="text-center p-3 w-10">L</th>
            <th className="text-center p-3 w-12">GD</th>
            <th className="text-center p-3 w-12 text-live-green">Pts</th>
            <th className="w-8 p-3" />
          </tr>
        </thead>
        <tbody>
          {sorted.map((entry, idx) => {
            const pos = idx + 1;
            const isExpanded = expandedRow === entry.teamName;

            // Position classes
            let posClass = "";
            if (pos <= 4) posClass = "pos-champions";
            else if (pos <= 6) posClass = "pos-europa";
            else if (pos > totalTeams - 3) posClass = "pos-relegation";

            const gdVal = Number(entry.record.goalDifference);
            const gdStr = gdVal > 0 ? `+${gdVal}` : `${gdVal}`;

            return (
              <>
                <tr
                  key={entry.teamName}
                  className={`border-b border-border/50 table-row-hover cursor-pointer transition-colors relative ${posClass}`}
                  onClick={() =>
                    setExpandedRow(isExpanded ? null : entry.teamName)
                  }
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setExpandedRow(isExpanded ? null : entry.teamName);
                    }
                  }}
                  tabIndex={0}
                  aria-expanded={isExpanded}
                >
                  <td className="p-3 text-center">
                    <span
                      className={[
                        "font-display font-bold text-sm tabular-nums",
                        pos <= 4
                          ? "text-live-green"
                          : pos > totalTeams - 3
                            ? "text-live-red"
                            : "text-muted-foreground",
                      ].join(" ")}
                    >
                      {pos}
                    </span>
                  </td>
                  <td className="p-3">
                    <span className="font-display font-bold text-sm text-foreground">
                      {entry.teamName}
                    </span>
                  </td>
                  <td className="p-3 text-center text-sm text-muted-foreground tabular-nums font-mono">
                    {Number(entry.record.gamesPlayed)}
                  </td>
                  <td className="p-3 text-center text-sm tabular-nums font-mono text-foreground">
                    {Number(entry.record.wins)}
                  </td>
                  <td className="p-3 text-center text-sm tabular-nums font-mono text-muted-foreground">
                    {Number(entry.record.draws)}
                  </td>
                  <td className="p-3 text-center text-sm tabular-nums font-mono text-muted-foreground">
                    {Number(entry.record.losses)}
                  </td>
                  <td className="p-3 text-center text-sm tabular-nums font-mono">
                    <span
                      className={
                        gdVal > 0
                          ? "text-live-green"
                          : gdVal < 0
                            ? "text-live-red"
                            : "text-muted-foreground"
                      }
                    >
                      {gdStr}
                    </span>
                  </td>
                  <td className="p-3 text-center">
                    <span className="font-display font-black text-base text-foreground tabular-nums">
                      {Number(entry.record.points)}
                    </span>
                  </td>
                  <td className="p-3 text-center text-muted-foreground">
                    {isExpanded ? (
                      <ChevronUp className="w-4 h-4 inline" />
                    ) : (
                      <ChevronDown className="w-4 h-4 inline" />
                    )}
                  </td>
                </tr>

                {isExpanded && (
                  <tr
                    key={`${entry.teamName}-expanded`}
                    className="border-b border-border/50"
                  >
                    <td colSpan={9} className="px-3 pb-3">
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        className="bg-surf-2 rounded-lg p-4"
                      >
                        <p className="text-xs font-display font-black uppercase tracking-wider text-muted-foreground mb-3">
                          Home / Away Record
                        </p>
                        <div className="grid grid-cols-2 gap-6 text-sm">
                          <div>
                            <p className="font-display font-bold text-foreground mb-2">
                              Home
                            </p>
                            <div className="space-y-1 text-xs font-mono">
                              <div className="flex justify-between">
                                <span className="text-muted-foreground">W</span>
                                <span className="text-live-green font-bold">
                                  {Number(entry.record.homeWins)}
                                </span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-muted-foreground">D</span>
                                <span>{Number(entry.record.homeDraws)}</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-muted-foreground">L</span>
                                <span className="text-live-red">
                                  {Number(entry.record.homeLosses)}
                                </span>
                              </div>
                            </div>
                          </div>
                          <div>
                            <p className="font-display font-bold text-foreground mb-2">
                              Away
                            </p>
                            <div className="space-y-1 text-xs font-mono">
                              <div className="flex justify-between">
                                <span className="text-muted-foreground">W</span>
                                <span className="text-live-green font-bold">
                                  {Number(entry.record.awayWins)}
                                </span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-muted-foreground">D</span>
                                <span>{Number(entry.record.awayDraws)}</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-muted-foreground">L</span>
                                <span className="text-live-red">
                                  {Number(entry.record.awayLosses)}
                                </span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    </td>
                  </tr>
                )}
              </>
            );
          })}
        </tbody>
      </table>

      {/* Legend */}
      <div className="flex flex-wrap items-center gap-4 p-3 border-t border-border text-xs text-muted-foreground">
        <span className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-sm bg-live-green/70" />
          Champions League (Top 4)
        </span>
        <span className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-sm bg-blue-500/70" />
          Europa League (5-6)
        </span>
        <span className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-sm bg-live-red/70" />
          Relegation Zone
        </span>
      </div>
    </div>
  );
}

export function TablesPage() {
  const [activeLeague, setActiveLeague] = useState<string>(LEAGUES[0]);

  return (
    <main className="min-h-screen pt-20 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="flex items-center gap-3 mb-8">
          <Trophy className="w-6 h-6 text-league-gold" />
          <h1 className="font-display font-black text-3xl uppercase tracking-wide text-foreground">
            League Tables
          </h1>
        </div>

        {/* League tabs */}
        <div className="overflow-x-auto no-scrollbar mb-6">
          <div className="flex items-center gap-2 pb-2 w-max">
            {LEAGUES.map((l) => (
              <button
                type="button"
                key={l}
                onClick={() => setActiveLeague(l)}
                className={[
                  "px-4 py-2.5 rounded-lg text-sm font-display font-semibold uppercase tracking-wider transition-all whitespace-nowrap",
                  activeLeague === l
                    ? "bg-league-gold/20 text-league-gold border border-league-gold/40"
                    : "border border-border text-muted-foreground hover:border-border/80 hover:text-foreground",
                ].join(" ")}
              >
                {l}
              </button>
            ))}
          </div>
        </div>

        <TableView league={activeLeague} />
      </div>
    </main>
  );
}
