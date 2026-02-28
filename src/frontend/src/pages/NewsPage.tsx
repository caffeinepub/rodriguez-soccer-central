import { Newspaper } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { ArticleCategory } from "../backend.d";
import {
  ArticleCard,
  ArticleCardSkeleton,
} from "../components/soccer/ArticleCard";
import { useArticlesByCategory } from "../hooks/useQueries";

type CategoryFilter = ArticleCategory | "all";

const CATEGORIES: { label: string; value: CategoryFilter }[] = [
  { label: "All", value: "all" },
  { label: "Transfers", value: ArticleCategory.transfers },
  { label: "Injuries", value: ArticleCategory.injuries },
  { label: "Features", value: ArticleCategory.features },
  { label: "Interviews", value: ArticleCategory.interviews },
];

export function NewsPage() {
  const [category, setCategory] = useState<CategoryFilter>("all");
  const { data: articles, isLoading } = useArticlesByCategory(category);

  return (
    <main className="min-h-screen pt-20 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <Newspaper className="w-6 h-6 text-live-green" />
            <h1 className="font-display font-black text-3xl uppercase tracking-wide text-foreground">
              News & Analysis
            </h1>
          </div>
          <p className="text-muted-foreground text-sm">
            Latest transfers, injuries, features, and exclusive interviews
          </p>
        </div>

        {/* Category filter */}
        <div className="flex flex-wrap items-center gap-2 mb-8">
          {CATEGORIES.map((cat) => (
            <button
              type="button"
              key={cat.value}
              onClick={() => setCategory(cat.value)}
              className={[
                "px-4 py-2 rounded-lg text-sm font-display font-semibold uppercase tracking-wider transition-all",
                category === cat.value
                  ? "bg-live-green/20 text-live-green border border-live-green/40"
                  : "border border-border text-muted-foreground hover:border-border/80 hover:text-foreground",
              ].join(" ")}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {["s1", "s2", "s3", "s4", "s5", "s6"].map((k) => (
              <ArticleCardSkeleton key={k} />
            ))}
          </div>
        ) : articles && articles.length > 0 ? (
          <motion.div
            key={category}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
          >
            {articles.map((article) => (
              <ArticleCard key={article.id.toString()} article={article} />
            ))}
          </motion.div>
        ) : (
          <div className="rounded-xl border border-border bg-card/50 p-16 text-center">
            <div className="text-5xl mb-4" aria-hidden="true">
              📰
            </div>
            <p className="font-display font-bold text-xl text-muted-foreground">
              No articles found
            </p>
            <p className="text-sm text-muted-foreground/70 mt-2">
              {category !== "all"
                ? `No ${category} articles yet`
                : "No articles published yet"}
            </p>
          </div>
        )}

        {!isLoading && articles && articles.length > 0 && (
          <p className="text-center text-xs text-muted-foreground mt-8">
            {articles.length} article{articles.length !== 1 ? "s" : ""}
            {category !== "all" ? ` in ${category}` : ""}
          </p>
        )}
      </div>
    </main>
  );
}
