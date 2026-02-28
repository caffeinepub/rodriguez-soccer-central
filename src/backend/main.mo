import Map "mo:core/Map";
import Array "mo:core/Array";
import Iter "mo:core/Iter";
import Text "mo:core/Text";
import Time "mo:core/Time";
import Runtime "mo:core/Runtime";
import Order "mo:core/Order";

actor {
  // Types
  type MatchStatus = {
    #upcoming;
    #live;
    #finished;
  };

  type Goalscorer = {
    player : Text;
    minute : Nat;
    team : Text;
  };

  type Match = {
    id : Nat;
    league : Text;
    homeTeam : Text;
    awayTeam : Text;
    homeScore : Nat;
    awayScore : Nat;
    status : MatchStatus;
    matchMinute : ?Nat;
    matchDateTime : Time.Time;
    goalscorers : [Goalscorer];
  };

  type ArticleCategory = {
    #transfers;
    #injuries;
    #features;
    #interviews;
  };

  type Article = {
    id : Nat;
    title : Text;
    summary : Text;
    body : Text;
    author : Text;
    category : ArticleCategory;
    publishDate : Time.Time;
    imageUrl : ?Text;
  };

  type TeamRecord = {
    gamesPlayed : Nat;
    wins : Nat;
    draws : Nat;
    losses : Nat;
    points : Nat;
    goalDifference : Int;
    homeWins : Nat;
    homeDraws : Nat;
    homeLosses : Nat;
    awayWins : Nat;
    awayDraws : Nat;
    awayLosses : Nat;
  };

  type LeagueTableEntry = {
    teamName : Text;
    record : TeamRecord;
  };

  type PollOption = {
    id : Nat;
    optionText : Text;
    votes : Nat;
  };

  type Poll = {
    id : Nat;
    question : Text;
    options : [PollOption];
    isActive : Bool;
  };

  type PlayerOfTheWeek = {
    name : Text;
    club : Text;
    league : Text;
    description : Text;
    goals : Nat;
    assists : Nat;
    rating : Float;
    imageUrl : Text;
  };

  // Comparison Functions
  module Match {
    public func compareById(m1 : Match, m2 : Match) : Order.Order {
      Nat.compare(m1.id, m2.id);
    };
  };

  module Article {
    public func compareById(a1 : Article, a2 : Article) : Order.Order {
      Nat.compare(a1.id, a2.id);
    };
  };

  module LeagueTableEntry {
    public func compareByPoints(e1 : LeagueTableEntry, e2 : LeagueTableEntry) : Order.Order {
      Nat.compare(e2.record.points, e1.record.points);
    };
  };

  // Storage
  var nextMatchId = 1;
  var nextArticleId = 1;
  var nextPollId = 1;

  let matches = Map.empty<Nat, Match>();
  let articles = Map.empty<Nat, Article>();
  let leagueTables = Map.empty<Text, [LeagueTableEntry]>();
  let polls = Map.empty<Nat, Poll>();
  var playerOfTheWeek : ?PlayerOfTheWeek = null;

  // Match Functions
  public query ({ caller }) func getAllMatches() : async [Match] {
    matches.values().toArray();
  };

  public query ({ caller }) func getMatchesByLeague(league : Text) : async [Match] {
    let matchesList = matches.values().toArray();
    matchesList.filter(
      func(m) {
        Text.equal(m.league, league);
      }
    );
  };

  public query ({ caller }) func getLiveMatches() : async [Match] {
    let matchesList = matches.values().toArray();
    matchesList.filter(
      func(m) {
        switch (m.status) {
          case (#live) { true };
          case (_) { false };
        };
      }
    );
  };

  public query ({ caller }) func getUpcomingMatches() : async [Match] {
    let matchesList = matches.values().toArray();
    matchesList.filter(
      func(m) {
        switch (m.status) {
          case (#upcoming) { true };
          case (_) { false };
        };
      }
    );
  };

  public query ({ caller }) func getFinishedMatches() : async [Match] {
    let matchesList = matches.values().toArray();
    matchesList.filter(
      func(m) {
        switch (m.status) {
          case (#finished) { true };
          case (_) { false };
        };
      }
    );
  };

  public shared ({ caller }) func addOrUpdateMatch(match : Match) : async Nat {
    if (match.id == 0) {
      let newMatch = { match with id = nextMatchId };
      matches.add(nextMatchId, newMatch);
      nextMatchId += 1;
      newMatch.id;
    } else {
      matches.add(match.id, match);
      match.id;
    };
  };

  // Article Functions
  public query ({ caller }) func getAllArticles() : async [Article] {
    articles.values().toArray();
  };

  public query ({ caller }) func getArticlesByCategory(category : ArticleCategory) : async [Article] {
    let articlesList = articles.values().toArray();
    articlesList.filter(
      func(a) {
        a.category == category;
      }
    );
  };

  public query ({ caller }) func getArticleById(id : Nat) : async Article {
    switch (articles.get(id)) {
      case (null) { Runtime.trap("Article not found") };
      case (?article) { article };
    };
  };

  public shared ({ caller }) func addArticle(article : Article) : async Nat {
    let newArticle = { article with id = nextArticleId };
    articles.add(nextArticleId, newArticle);
    nextArticleId += 1;
    newArticle.id;
  };

  // League Table Functions
  public query ({ caller }) func getLeagueTable(league : Text) : async [LeagueTableEntry] {
    switch (leagueTables.get(league)) {
      case (null) { Runtime.trap("League table not found") };
      case (?table) {
        table.sort(LeagueTableEntry.compareByPoints);
      };
    };
  };

  public shared ({ caller }) func updateLeagueTable(league : Text, entries : [LeagueTableEntry]) : async () {
    leagueTables.add(league, entries);
  };

  // Poll Functions
  public query ({ caller }) func getActivePoll() : async ?Poll {
    let pollsList = polls.values().toArray();
    let activePolls = pollsList.filter(
      func(p) {
        p.isActive;
      }
    );
    switch (activePolls.size()) {
      case (0) { null };
      case (_) { ?activePolls[0] };
    };
  };

  public shared ({ caller }) func vote(pollId : Nat, optionId : Nat) : async () {
    switch (polls.get(pollId)) {
      case (null) { Runtime.trap("Poll not found") };
      case (?poll) {
        if (not poll.isActive) { Runtime.trap("Poll is not active") };

        let updatedOptions = poll.options.map(
          func(opt) {
            if (opt.id == optionId) {
              { opt with votes = opt.votes + 1 };
            } else { opt };
          }
        );

        let updatedPoll = { poll with options = updatedOptions };
        polls.add(pollId, updatedPoll);
      };
    };
  };

  public shared ({ caller }) func addPoll(poll : Poll) : async Nat {
    if (poll.isActive) {
      let pollsList = polls.values().toArray();
      let activePolls = pollsList.filter(
        func(p) {
          p.isActive;
        }
      );
      if (activePolls.size() > 0) {
        Runtime.trap("Only one active poll allowed");
      };
    };

    let newPoll = { poll with id = nextPollId };
    polls.add(nextPollId, newPoll);
    nextPollId += 1;
    newPoll.id;
  };

  // Player of the Week Functions
  public query ({ caller }) func getPlayerOfTheWeek() : async ?PlayerOfTheWeek {
    playerOfTheWeek;
  };

  public shared ({ caller }) func updatePlayerOfTheWeek(player : PlayerOfTheWeek) : async () {
    playerOfTheWeek := ?player;
  };

  // Seed Data
  public shared ({ caller }) func seedData() : async () {
    // Seed matches, articles, league tables, polls, and player of the week
    // Implemented as data arrays for brevity
    let sampleMatches : [Match] = [
      {
        id = 0;
        league = "Premier League";
        homeTeam = "Manchester United";
        awayTeam = "Liverpool";
        homeScore = 1;
        awayScore = 2;
        status = #finished;
        matchMinute = null;
        matchDateTime = -1707302400000000000;
        goalscorers = [
          {
            player = "Player1";
            minute = 27;
            team = "Manchester United";
          },
          {
            player = "Player2";
            minute = 44;
            team = "Liverpool";
          },
        ];
      },
      {
        id = 0;
        league = "La Liga";
        homeTeam = "Real Madrid";
        awayTeam = "Barcelona";
        homeScore = 2;
        awayScore = 2;
        status = #live;
        matchMinute = ?67;
        matchDateTime = -1707302400000000000;
        goalscorers = [
          {
            player = "Player3";
            minute = 12;
            team = "Real Madrid";
          },
        ];
      },
    ];

    let sampleArticles : [Article] = [
      {
        id = 0;
        title = "Transfer Rumors: Star Striker on the Move?";
        summary = "Top clubs are eyeing a big signing...";
        body = "Full article text here...";
        author = "John Smith";
        category = #transfers;
        publishDate = -1707302400000000000;
        imageUrl = ? "https://example.com/image.jpg";
      },
    ];

    let sampleLeagueTables : [LeagueTableEntry] = [
      {
        teamName = "Manchester United";
        record = {
          gamesPlayed = 23;
          wins = 17;
          draws = 2;
          losses = 4;
          points = 53;
          goalDifference = 37;
          homeWins = 10;
          homeDraws = 1;
          homeLosses = 1;
          awayWins = 7;
          awayDraws = 1;
          awayLosses = 3;
        };
      },
      {
        teamName = "Liverpool";
        record = {
          gamesPlayed = 24;
          wins = 16;
          draws = 4;
          losses = 4;
          points = 52;
          goalDifference = 28;
          homeWins = 9;
          homeDraws = 3;
          homeLosses = 0;
          awayWins = 7;
          awayDraws = 1;
          awayLosses = 4;
        };
      },
      {
        teamName = "Chelsea";
        record = {
          gamesPlayed = 24;
          wins = 14;
          draws = 4;
          losses = 6;
          points = 46;
          goalDifference = 12;
          homeWins = 8;
          homeDraws = 0;
          homeLosses = 4;
          awayWins = 6;
          awayDraws = 4;
          awayLosses = 2;
        };
      },
    ];

    // Seed matches
    for (match in sampleMatches.values()) {
      let _ = await addOrUpdateMatch(match);
    };

    // Seed articles
    for (article in sampleArticles.values()) {
      let _ = await addArticle(article);
    };

    // Seed league table entries
    await updateLeagueTable("Premier League", sampleLeagueTables);

    // Seed poll
    let samplePoll : Poll = {
      id = 0;
      question = "Who will win the Premier League?";
      options = [
        { id = 1; optionText = "Manchester United"; votes = 0 },
        { id = 2; optionText = "Liverpool"; votes = 0 },
        { id = 3; optionText = "Chelsea"; votes = 0 },
      ];
      isActive = true;
    };
    let _ = await addPoll(samplePoll);

    // Seed player of the week
    let samplePlayerOfTheWeek : PlayerOfTheWeek = {
      name = "Cristiano Ronaldo";
      club = "Manchester United";
      league = "Premier League";
      description = "Excellent performance with 2 goals and 1 assist";
      goals = 2;
      assists = 1;
      rating = 9.5;
      imageUrl = "https://example.com/ronaldo.jpg";
    };
    await updatePlayerOfTheWeek(samplePlayerOfTheWeek);
  };
};
