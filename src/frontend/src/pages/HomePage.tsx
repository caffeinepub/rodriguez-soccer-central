import { Link } from "@tanstack/react-router";
import { ArrowRight, Clock, Flame } from "lucide-react";
import { motion } from "motion/react";
import {
  ArticleCard,
  ArticleCardSkeleton,
} from "../components/soccer/ArticleCard";
import { MatchCard, MatchCardSkeleton } from "../components/soccer/MatchCard";
import {
  PlayerOfWeekCard,
  PlayerOfWeekSkeleton,
} from "../components/soccer/PlayerOfWeekCard";
import { PollWidget } from "../components/soccer/PollWidget";
import {
  useActivePoll,
  useAllArticles,
  useLiveMatches,
  usePlayerOfTheWeek,
  useUpcomingMatches,
} from "../hooks/useQueries";

function SectionTitle({
  icon: Icon,
  label,
  href,
}: {
  icon: React.ElementType;
  label: string;
  href?: string;
}) {
  return (
    <div className="flex items-center justify-between mb-5">
      <div className="flex items-center gap-2">
        <Icon className="w-5 h-5 text-live-green" />
        <h2 className="font-display font-black text-xl uppercase tracking-wide text-foreground">
          {label}
        </h2>
      </div>
      {href && (
        <Link
          to={href}
          className="flex items-center gap-1 text-xs font-display font-semibold uppercase tracking-wider text-muted-foreground hover:text-live-green transition-colors"
        >
          View all <ArrowRight className="w-3 h-3" />
        </Link>
      )}
    </div>
  );
}

export function HomePage() {
  const { data: liveMatches, isLoading: liveLoading } = useLiveMatches();
  const { data: upcomingMatches, isLoading: upcomingLoading } =
    useUpcomingMatches();
  const { data: player, isLoading: playerLoading } = usePlayerOfTheWeek();
  const { data: poll } = useActivePoll();
  const { data: articles, isLoading: articlesLoading } = useAllArticles();

  const topArticles = articles?.slice(0, 3) ?? [];

  return (
    <main className="min-h-screen">
      {/* ─── Hero ─────────────────────────────────────────────── */}
      <section className="relative overflow-hidden" aria-label="Hero">
        <div className="relative h-[420px] md:h-[480px] overflow-hidden">
          <img
            src="/assets/generated/hero-banner.dim_1200x400.jpg"
            alt="Soccer stadium at night"
            className="w-full h-full object-cover"
          />
          {/* Multi-layer overlay */}
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(to right, oklch(0.08 0.015 265 / 0.92) 0%, oklch(0.08 0.015 265 / 0.6) 50%, oklch(0.08 0.015 265 / 0.3) 100%)",
            }}
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(to top, oklch(0.11 0.012 265) 0%, transparent 60%)",
            }}
          />

          {/* Text */}
          <div className="absolute inset-0 flex flex-col justify-center px-6 sm:px-12 md:px-16 max-w-4xl">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
            >
              <p className="text-live-green font-display font-black text-xs uppercase tracking-[0.3em] mb-3">
                ⚽ Welcome to
              </p>
              <h1 className="font-display font-black text-4xl sm:text-5xl md:text-6xl text-foreground leading-tight">
                Rodriguez
                <br />
                <span className="text-live-green">Soccer</span> Central
              </h1>
              <p className="mt-4 text-sm sm:text-base text-muted-foreground font-body max-w-lg leading-relaxed">
                Your Ultimate European Soccer Hub • Live Scores, Tables, News &
                More
                <br />
                <span className="text-live-green/80">
                  Powered by Dyland Rodriguez 🔥
                </span>
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="flex items-center gap-3 mt-6"
            >
              <Link
                to="/live"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-live-green/20 border border-live-green/40 text-live-green font-display font-bold text-sm uppercase tracking-wider hover:bg-live-green/30 transition-all"
              >
                <span className="w-2 h-2 rounded-full bg-live-green animate-live" />
                Live Scores
              </Link>
              <Link
                to="/tables"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-border text-muted-foreground font-display font-bold text-sm uppercase tracking-wider hover:border-foreground/40 hover:text-foreground transition-all"
              >
                Tables
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 space-y-14">
        {/* ─── Live Now ──────────────────────────────────────── */}
        <section aria-labelledby="live-heading">
          <SectionTitle icon={Flame} label="Live Now" href="/live" />
          {liveLoading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {["sk1", "sk2", "sk3"].map((k) => (
                <MatchCardSkeleton key={k} />
              ))}
            </div>
          ) : liveMatches && liveMatches.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {liveMatches.map((m) => (
                <MatchCard key={m.id.toString()} match={m} />
              ))}
            </div>
          ) : (
            <div className="rounded-xl border border-border bg-card/50 p-10 text-center">
              <div className="text-4xl mb-3" aria-hidden="true">
                😴
              </div>
              <p className="font-display font-semibold text-muted-foreground">
                No live matches right now
              </p>
              <p className="text-sm text-muted-foreground/70 mt-1">
                Check back soon for live action!
              </p>
            </div>
          )}
        </section>

        {/* ─── Upcoming + Player + Poll ──────────────────────── */}
        <section aria-labelledby="upcoming-heading">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Upcoming (2/3 width) */}
            <div className="lg:col-span-2">
              <SectionTitle
                icon={Clock}
                label="Upcoming Fixtures"
                href="/live"
              />
              {upcomingLoading ? (
                <div className="space-y-3">
                  {["sk1", "sk2", "sk3", "sk4"].map((k) => (
                    <MatchCardSkeleton key={k} />
                  ))}
                </div>
              ) : upcomingMatches && upcomingMatches.length > 0 ? (
                <div className="space-y-3">
                  {upcomingMatches.slice(0, 6).map((m) => (
                    <MatchCard key={m.id.toString()} match={m} compact />
                  ))}
                </div>
              ) : (
                <div className="rounded-xl border border-border bg-card/50 p-10 text-center">
                  <p className="font-display font-semibold text-muted-foreground">
                    No upcoming matches scheduled
                  </p>
                </div>
              )}
            </div>

            {/* Sidebar: Player of the Week + Poll */}
            <div className="space-y-5">
              {playerLoading ? (
                <PlayerOfWeekSkeleton />
              ) : player ? (
                <PlayerOfWeekCard player={player} />
              ) : null}

              {poll && <PollWidget poll={poll} />}
            </div>
          </div>
        </section>

        {/* ─── Latest News ───────────────────────────────────── */}
        <section aria-labelledby="news-heading">
          <SectionTitle icon={Flame} label="Latest News" href="/news" />
          {articlesLoading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {["sk1", "sk2", "sk3"].map((k) => (
                <ArticleCardSkeleton key={k} />
              ))}
            </div>
          ) : topArticles.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {topArticles.map((a) => (
                <ArticleCard key={a.id.toString()} article={a} />
              ))}
            </div>
          ) : (
            <div className="rounded-xl border border-border bg-card/50 p-10 text-center">
              <p className="font-display font-semibold text-muted-foreground">
                No articles yet
              </p>
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
