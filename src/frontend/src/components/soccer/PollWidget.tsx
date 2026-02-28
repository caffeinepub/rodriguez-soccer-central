import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { BarChart2, CheckCircle2, Loader2 } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import type { Poll } from "../../backend.d";
import { useVote } from "../../hooks/useQueries";
import { getPollPercentage, getPollTotalVotes } from "../../utils/soccerUtils";

interface PollWidgetProps {
  poll: Poll;
}

export function PollWidget({ poll }: PollWidgetProps) {
  const [voted, setVoted] = useState<bigint | null>(null);
  const { mutate, isPending } = useVote();

  const totalVotes = getPollTotalVotes(poll.options);

  const handleVote = (optionId: bigint) => {
    if (voted !== null || isPending) return;
    setVoted(optionId);
    mutate({ pollId: poll.id, optionId });
  };

  return (
    <div className="rounded-xl border border-border bg-card p-5 shadow-card">
      {/* Header */}
      <div className="flex items-center gap-2 mb-4">
        <div className="w-8 h-8 rounded-lg bg-live-green/10 border border-live-green/30 flex items-center justify-center">
          <BarChart2 className="w-4 h-4 text-live-green" />
        </div>
        <div>
          <p className="text-xs text-muted-foreground uppercase tracking-wider font-display font-semibold">
            Fan Poll
          </p>
          <h3 className="font-display font-bold text-sm text-foreground leading-tight">
            {poll.question}
          </h3>
        </div>
      </div>

      {/* Options */}
      <div className="space-y-2">
        {poll.options.map((option) => {
          const pct = getPollPercentage(
            option.votes,
            voted !== null ? totalVotes + 0 : totalVotes,
          );
          const isSelected = voted === option.id;

          return (
            <div key={option.id.toString()}>
              {voted !== null ? (
                /* Show results */
                <div className="space-y-1">
                  <div className="flex items-center justify-between text-sm">
                    <span
                      className={[
                        "font-display font-semibold",
                        isSelected ? "text-live-green" : "text-foreground",
                      ].join(" ")}
                    >
                      {option.optionText}
                      {isSelected && (
                        <CheckCircle2 className="inline w-3.5 h-3.5 ml-1 text-live-green" />
                      )}
                    </span>
                    <span className="font-display font-bold text-muted-foreground">
                      {pct}%
                    </span>
                  </div>
                  <div className="relative h-2 rounded-full overflow-hidden bg-muted/40">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${pct}%` }}
                      transition={{ duration: 0.6, ease: "easeOut" }}
                      className={[
                        "h-full rounded-full",
                        isSelected ? "bg-live-green" : "bg-muted-foreground/40",
                      ].join(" ")}
                    />
                  </div>
                </div>
              ) : (
                /* Show vote button */
                <Button
                  variant="outline"
                  size="sm"
                  className="w-full justify-start text-left h-auto py-2.5 font-display font-semibold border-border hover:border-live-green/50 hover:bg-live-green/5 hover:text-live-green transition-all"
                  onClick={() => handleVote(option.id)}
                  disabled={isPending}
                >
                  {isPending && voted === null && (
                    <Loader2 className="w-3.5 h-3.5 mr-2 animate-spin" />
                  )}
                  {option.optionText}
                </Button>
              )}
            </div>
          );
        })}
      </div>

      {/* Total votes */}
      <p className="mt-3 text-xs text-muted-foreground text-right">
        {totalVotes} vote{totalVotes !== 1 ? "s" : ""}
      </p>
    </div>
  );
}
