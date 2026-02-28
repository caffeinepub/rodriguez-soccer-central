import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type {
  Article,
  ArticleCategory,
  LeagueTableEntry,
  Match,
  PlayerOfTheWeek,
  Poll,
} from "../backend.d";
import { useActor } from "./useActor";

export function useAllMatches() {
  const { actor, isFetching } = useActor();
  return useQuery<Match[]>({
    queryKey: ["allMatches"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllMatches();
    },
    enabled: !!actor && !isFetching,
    refetchInterval: 60_000,
  });
}

export function useLiveMatches() {
  const { actor, isFetching } = useActor();
  return useQuery<Match[]>({
    queryKey: ["liveMatches"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getLiveMatches();
    },
    enabled: !!actor && !isFetching,
    refetchInterval: 30_000,
  });
}

export function useUpcomingMatches() {
  const { actor, isFetching } = useActor();
  return useQuery<Match[]>({
    queryKey: ["upcomingMatches"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getUpcomingMatches();
    },
    enabled: !!actor && !isFetching,
    refetchInterval: 60_000,
  });
}

export function useFinishedMatches() {
  const { actor, isFetching } = useActor();
  return useQuery<Match[]>({
    queryKey: ["finishedMatches"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getFinishedMatches();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useMatchesByLeague(league: string) {
  const { actor, isFetching } = useActor();
  return useQuery<Match[]>({
    queryKey: ["matchesByLeague", league],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getMatchesByLeague(league);
    },
    enabled: !!actor && !isFetching && !!league,
  });
}

export function useAllArticles() {
  const { actor, isFetching } = useActor();
  return useQuery<Article[]>({
    queryKey: ["allArticles"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllArticles();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useArticlesByCategory(category: ArticleCategory | "all") {
  const { actor, isFetching } = useActor();
  return useQuery<Article[]>({
    queryKey: ["articlesByCategory", category],
    queryFn: async () => {
      if (!actor) return [];
      if (category === "all") return actor.getAllArticles();
      return actor.getArticlesByCategory(category);
    },
    enabled: !!actor && !isFetching,
  });
}

export function useLeagueTable(league: string) {
  const { actor, isFetching } = useActor();
  return useQuery<LeagueTableEntry[]>({
    queryKey: ["leagueTable", league],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getLeagueTable(league);
    },
    enabled: !!actor && !isFetching && !!league,
  });
}

export function useActivePoll() {
  const { actor, isFetching } = useActor();
  return useQuery<Poll | null>({
    queryKey: ["activePoll"],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getActivePoll();
    },
    enabled: !!actor && !isFetching,
  });
}

export function usePlayerOfTheWeek() {
  const { actor, isFetching } = useActor();
  return useQuery<PlayerOfTheWeek | null>({
    queryKey: ["playerOfTheWeek"],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getPlayerOfTheWeek();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useVote() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({
      pollId,
      optionId,
    }: {
      pollId: bigint;
      optionId: bigint;
    }) => {
      if (!actor) throw new Error("No actor");
      return actor.vote(pollId, optionId);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["activePoll"] });
    },
  });
}

export function useSeedData() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async () => {
      if (!actor) throw new Error("No actor");
      return actor.seedData();
    },
    onSuccess: () => {
      queryClient.invalidateQueries();
    },
  });
}
