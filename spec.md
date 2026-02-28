# Rodriguez Soccer Central

## Current State
New project — no existing code.

## Requested Changes (Diff)

### Add
- **Live Scores & Fixtures section**: Displays live/upcoming match scores across major European leagues (Premier League, La Liga, Serie A, Bundesliga, Ligue 1, Eredivisie, Primeira Liga). Each match shows teams, score, match minute or countdown timer.
- **Results Archive section**: Past match results with stats, goalscorers. Filterable/sortable by date, team, competition.
- **News & Player Updates section**: Articles covering transfers, injuries, player performances, interviews, rising stars, legends, coach strategies.
- **League Tables & Standings section**: Points tables for Europe's top leagues with points, goal difference, home/away records.
- **Special Sections**:
  - Player of the Week feature card
  - Interactive fan polls (match predictions)
  - Highlights/video recap links
- **Footer Live Feed**: Scrolling ticker showing live European scores, updated periodically (simulated with stored data).
- **Admin area**: Ability to add/edit matches, news articles, league table data, player of the week, polls.

### Modify
- Nothing (new project).

### Remove
- Nothing (new project).

## Implementation Plan

### Backend (Motoko)
- `Match` type: id, homeTeam, awayTeam, homeScore, awayScore, league, status (live/upcoming/finished), matchMinute, date, goalscorers
- `NewsArticle` type: id, title, summary, body, author, category, publishedAt, imageUrl
- `LeagueTable` type: league, entries (team, played, won, drawn, lost, points, goalDiff, homeRecord, awayRecord)
- `Poll` type: id, question, options (label, votes), active
- `PlayerOfWeek` type: name, club, league, stats, imageUrl, description
- CRUD operations for matches, news, league tables, polls, player of week
- Query methods: getMatchesByLeague, getLiveMatches, getUpcomingMatches, getResultsArchive, getNewsByCategory, getLeagueTable, getActivePoll, getPlayerOfWeek, vote on poll
- Seed data: sample matches for all leagues, sample news articles, sample league tables, sample poll, sample player of week

### Frontend
- Single-page app with top navigation: Home, Live Scores, Results, Tables, News, Polls
- Hero/header with site branding (Rodriguez Soccer Central, owned by Dyland Rodriguez)
- Live Scores page: Cards per league, live score display with match minute indicator
- Results Archive page: Filter controls (league, date range), match result cards with goalscorer details
- League Tables page: Tab per league, sortable standings table
- News page: Article grid with category filters, article detail view
- Special Section on home: Player of the Week card + fan poll widget
- Footer: Animated score ticker showing live European scores
- Responsive design optimized for desktop and mobile
