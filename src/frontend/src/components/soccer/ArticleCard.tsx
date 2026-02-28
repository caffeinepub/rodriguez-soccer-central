import { Badge } from "@/components/ui/badge";
import { Calendar, User, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import type { Article } from "../../backend.d";
import { ArticleCategory } from "../../backend.d";
import { formatDateTime } from "../../utils/soccerUtils";

const CATEGORY_COLORS: Record<ArticleCategory, string> = {
  [ArticleCategory.transfers]:
    "bg-blue-500/20 text-blue-300 border-blue-500/30",
  [ArticleCategory.injuries]:
    "bg-yellow-500/20 text-yellow-300 border-yellow-500/30",
  [ArticleCategory.features]:
    "bg-purple-500/20 text-purple-300 border-purple-500/30",
  [ArticleCategory.interviews]:
    "bg-live-green/20 text-live-green border-live-green/30",
};

interface ArticleCardProps {
  article: Article;
}

export function ArticleCard({ article }: ArticleCardProps) {
  const [expanded, setExpanded] = useState(false);

  const color =
    CATEGORY_COLORS[article.category] ??
    "bg-muted/20 text-muted-foreground border-border";

  return (
    <>
      <motion.article
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        whileHover={{ y: -2 }}
        transition={{ duration: 0.2 }}
        className="rounded-lg border border-border bg-card overflow-hidden cursor-pointer group shadow-card hover:border-live-green/30 transition-colors duration-200"
        onClick={() => setExpanded(true)}
        tabIndex={0}
        onKeyDown={(e) => e.key === "Enter" && setExpanded(true)}
        aria-label={`Read article: ${article.title}`}
      >
        {/* Article image */}
        <div className="aspect-[16/9] overflow-hidden bg-surf-2 relative">
          {article.imageUrl ? (
            <img
              src={article.imageUrl}
              alt={article.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              loading="lazy"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center">
              <div
                className="text-4xl select-none opacity-30"
                aria-hidden="true"
              >
                ⚽
              </div>
            </div>
          )}
          <div className="absolute top-2 left-2">
            <span
              className={`text-xs font-display font-bold uppercase tracking-wider px-2 py-1 rounded border ${color}`}
            >
              {article.category}
            </span>
          </div>
        </div>

        <div className="p-4">
          <h3 className="font-display font-bold text-base text-foreground mb-2 leading-snug group-hover:text-live-green transition-colors line-clamp-2">
            {article.title}
          </h3>
          <p className="text-sm text-muted-foreground line-clamp-2 mb-3">
            {article.summary}
          </p>
          <div className="flex items-center justify-between text-xs text-muted-foreground">
            <span className="flex items-center gap-1">
              <User className="w-3 h-3" />
              {article.author}
            </span>
            <span className="flex items-center gap-1">
              <Calendar className="w-3 h-3" />
              {formatDateTime(article.publishDate)}
            </span>
          </div>
        </div>
      </motion.article>

      {/* Article Modal */}
      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-start justify-center p-4 sm:p-8"
            style={{ background: "oklch(0.05 0.01 265 / 0.92)" }}
            onClick={() => setExpanded(false)}
            aria-label={article.title}
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              className="bg-card border border-border rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-card mt-16"
              onClick={(e) => e.stopPropagation()}
            >
              {article.imageUrl && (
                <div className="aspect-[16/9] overflow-hidden rounded-t-xl">
                  <img
                    src={article.imageUrl}
                    alt={article.title}
                    className="w-full h-full object-cover"
                  />
                </div>
              )}
              <div className="p-6">
                <div className="flex items-start justify-between gap-4 mb-4">
                  <span
                    className={`text-xs font-display font-bold uppercase tracking-wider px-2 py-1 rounded border ${color}`}
                  >
                    {article.category}
                  </span>
                  <button
                    type="button"
                    onClick={() => setExpanded(false)}
                    aria-label="Close article"
                    className="text-muted-foreground hover:text-foreground transition-colors shrink-0"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
                <h2 className="font-display font-black text-2xl text-foreground mb-3 leading-tight">
                  {article.title}
                </h2>
                <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
                  <span className="flex items-center gap-1">
                    <User className="w-3.5 h-3.5" />
                    {article.author}
                  </span>
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5" />
                    {formatDateTime(article.publishDate)}
                  </span>
                </div>
                <p className="text-sm text-muted-foreground mb-4 font-medium">
                  {article.summary}
                </p>
                <div className="prose prose-invert prose-sm max-w-none text-muted-foreground leading-relaxed">
                  {article.body.split("\n").map((para) => (
                    <p key={para.slice(0, 30)} className="mb-3">
                      {para}
                    </p>
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export function ArticleCardSkeleton() {
  return (
    <div className="rounded-lg border border-border bg-card overflow-hidden animate-pulse">
      <div className="aspect-[16/9] bg-muted" />
      <div className="p-4 space-y-2">
        <div className="h-4 bg-muted rounded w-3/4" />
        <div className="h-3 bg-muted rounded w-full" />
        <div className="h-3 bg-muted rounded w-2/3" />
      </div>
    </div>
  );
}
