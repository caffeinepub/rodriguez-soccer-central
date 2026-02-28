import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Article {
    id: bigint;
    title: string;
    publishDate: Time;
    body: string;
    author: string;
    summary: string;
    imageUrl?: string;
    category: ArticleCategory;
}
export type Time = bigint;
export interface PlayerOfTheWeek {
    assists: bigint;
    club: string;
    name: string;
    description: string;
    imageUrl: string;
    league: string;
    goals: bigint;
    rating: number;
}
export interface PollOption {
    id: bigint;
    votes: bigint;
    optionText: string;
}
export interface Goalscorer {
    player: string;
    team: string;
    minute: bigint;
}
export interface Match {
    id: bigint;
    status: MatchStatus;
    homeTeam: string;
    league: string;
    homeScore: bigint;
    awayTeam: string;
    awayScore: bigint;
    goalscorers: Array<Goalscorer>;
    matchDateTime: Time;
    matchMinute?: bigint;
}
export interface TeamRecord {
    homeDraws: bigint;
    goalDifference: bigint;
    awayDraws: bigint;
    gamesPlayed: bigint;
    homeWins: bigint;
    wins: bigint;
    losses: bigint;
    awayWins: bigint;
    awayLosses: bigint;
    draws: bigint;
    homeLosses: bigint;
    points: bigint;
}
export interface Poll {
    id: bigint;
    question: string;
    isActive: boolean;
    options: Array<PollOption>;
}
export interface LeagueTableEntry {
    teamName: string;
    record: TeamRecord;
}
export enum ArticleCategory {
    features = "features",
    transfers = "transfers",
    injuries = "injuries",
    interviews = "interviews"
}
export enum MatchStatus {
    upcoming = "upcoming",
    live = "live",
    finished = "finished"
}
export interface backendInterface {
    addArticle(article: Article): Promise<bigint>;
    addOrUpdateMatch(match: Match): Promise<bigint>;
    addPoll(poll: Poll): Promise<bigint>;
    getActivePoll(): Promise<Poll | null>;
    getAllArticles(): Promise<Array<Article>>;
    getAllMatches(): Promise<Array<Match>>;
    getArticleById(id: bigint): Promise<Article>;
    getArticlesByCategory(category: ArticleCategory): Promise<Array<Article>>;
    getFinishedMatches(): Promise<Array<Match>>;
    getLeagueTable(league: string): Promise<Array<LeagueTableEntry>>;
    getLiveMatches(): Promise<Array<Match>>;
    getMatchesByLeague(league: string): Promise<Array<Match>>;
    getPlayerOfTheWeek(): Promise<PlayerOfTheWeek | null>;
    getUpcomingMatches(): Promise<Array<Match>>;
    seedData(): Promise<void>;
    updateLeagueTable(league: string, entries: Array<LeagueTableEntry>): Promise<void>;
    updatePlayerOfTheWeek(player: PlayerOfTheWeek): Promise<void>;
    vote(pollId: bigint, optionId: bigint): Promise<void>;
}
