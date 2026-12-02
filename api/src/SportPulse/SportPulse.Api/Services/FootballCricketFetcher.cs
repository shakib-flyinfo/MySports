// Services/FootballCricketFetcher.cs
using Microsoft.AspNetCore.SignalR;
using Microsoft.EntityFrameworkCore;
using SportPulse.Api.Data;
using SportPulse.Api.DTOs;
using SportPulse.Api.Hubs;
using System.Text.Json;

namespace SportPulse.Api.Services
{
    public class FootballCricketFetcher : BackgroundService
    {
        private readonly IHttpClientFactory _httpClientFactory;
        private readonly IHubContext<LiveScoreHub> _hubContext;
        private readonly ILogger<FootballCricketFetcher> _logger;
        private readonly IConfiguration _configuration;
        private readonly IServiceProvider _serviceProvider;

        private static readonly List<(string Sport, string League, string Url)> Endpoints = new()
        {
            // Football
            ("Football", "UEFA Champions League", "soccer/uefa.champions/scoreboard"),
            ("Football", "Premier League", "soccer/eng.1/scoreboard"),
            ("Football", "La Liga", "soccer/esp.1/scoreboard"),
            ("Football", "Serie A", "soccer/ita.1/scoreboard"),
            ("Football", "Bundesliga", "soccer/ger.1/scoreboard"),
            ("Football", "Ligue 1", "soccer/fra.1/scoreboard"),
            ("Football", "MLS", "soccer/usa.1/scoreboard"),
            ("Football", "Saudi Pro League", "soccer/ksa.1/scoreboard"),
            ("Football", "Indian Super League", "soccer/ind.1/scoreboard"),
            ("Football", "UEFA Europa League", "soccer/uefa.europa/scoreboard"),

            // Cricket
            ("Cricket", "ICC Cricket World Cup", "cricket/8039/scoreboard"),
            ("Cricket", "ICC T20 World Cup", "cricket/8040/scoreboard"),
            ("Cricket", "IPL", "cricket/8048/scoreboard"),
            ("Cricket", "Big Bash League", "cricket/8044/scoreboard"),
            ("Cricket", "The Ashes", "cricket/8042/scoreboard"),
        };

        public FootballCricketFetcher(
            IHttpClientFactory httpClientFactory,
            IHubContext<LiveScoreHub> hubContext,
            ILogger<FootballCricketFetcher> logger,
            IConfiguration configuration,
            IServiceProvider serviceProvider)
        {
            _httpClientFactory = httpClientFactory;
            _hubContext = hubContext;
            _logger = logger;
            _configuration = configuration;
            _serviceProvider = serviceProvider;
        }

        protected override async Task ExecuteAsync(CancellationToken stoppingToken)
        {
            var interval = _configuration.GetValue<int>("SportsApi:RefreshIntervalSeconds", 60);
            var baseUrl = _configuration.GetValue<string>("SportsApi:BaseUrl");

            while (!stoppingToken.IsCancellationRequested)
            {
                var allMatches = new List<LiveMatchDto>();
                int liveCount = 0, upcomingCount = 0, finishedCount = 0;

                // ১. ESPN API থেকে ডাটা আনার চেষ্টা (dates প্যারামিটার ছাড়া)
                foreach (var (sport, league, endpoint) in Endpoints)
                {
                    try
                    {
                        var client = _httpClientFactory.CreateClient();
                        client.Timeout = TimeSpan.FromSeconds(10);

                        var url = $"{baseUrl}/{endpoint}"; // dates প্যারামিটার সরানো হয়েছে

                        var response = await client.GetAsync(url, stoppingToken);

                        if (response.IsSuccessStatusCode)
                        {
                            var json = await response.Content.ReadAsStringAsync(stoppingToken);
                            var matches = ParseEspnMatches(json, sport, league);

                            foreach (var m in matches)
                            {
                                if (allMatches.Any(x => x.Id == m.Id)) continue;

                                if (m.Status == "LIVE") liveCount++;
                                else if (m.Status == "UPCOMING") upcomingCount++;
                                else if (m.Status == "FT") finishedCount++;

                                allMatches.Add(m);
                            }
                        }
                    }
                    catch (Exception ex)
                    {
                        _logger.LogDebug($"Skip {sport} - {league}: {ex.Message}");
                    }
                }

                // ২. যদি ESPN API থেকে কোনো ম্যাচ না আসে, ডাটাবেস থেকে আনুন
                if (allMatches.Count == 0)
                {
                    _logger.LogWarning("⚠️ ESPN returned no matches. Loading from database...");
                    allMatches = await LoadFromDatabaseAsync();

                    liveCount = allMatches.Count(m => m.Status == "LIVE");
                    upcomingCount = allMatches.Count(m => m.Status == "UPCOMING");
                    finishedCount = allMatches.Count(m => m.Status == "FT");
                }
                // যদি ESPN থেকে কিছু আসে, ডাটাবেসের ম্যাচগুলোকেও যোগ করুন (ডুপ্লিকেট ছাড়া)
                else
                {
                    var dbMatches = await LoadFromDatabaseAsync();
                    foreach (var dbMatch in dbMatches)
                    {
                        if (!allMatches.Any(x => x.Id == dbMatch.Id))
                        {
                            if (dbMatch.Status == "LIVE") liveCount++;
                            else if (dbMatch.Status == "UPCOMING") upcomingCount++;
                            else if (dbMatch.Status == "FT") finishedCount++;
                            allMatches.Add(dbMatch);
                        }
                    }
                }

                _logger.LogInformation($"📊 Total: {allMatches.Count} | LIVE: {liveCount} | Upcoming: {upcomingCount} | FT: {finishedCount}");

                // ৩. SignalR দিয়ে ডাটা পাঠান
                await _hubContext.Clients.All.SendAsync("ReceiveLiveScores", allMatches, stoppingToken);
                await _hubContext.Clients.All.SendAsync("ReceiveMatchStats", new
                {
                    Total = allMatches.Count,
                    Live = liveCount,
                    Upcoming = upcomingCount,
                    Finished = finishedCount,
                    UpdatedAt = DateTime.UtcNow
                }, stoppingToken);

                await Task.Delay(TimeSpan.FromSeconds(interval), stoppingToken);
            }
        }

        private async Task<List<LiveMatchDto>> LoadFromDatabaseAsync()
        {
            try
            {
                using var scope = _serviceProvider.CreateScope();
                var db = scope.ServiceProvider.GetRequiredService<AppDbContext>();
                var dbMatches = await db.Matches.ToListAsync();

                return dbMatches.Select(m => new LiveMatchDto
                {
                    Id = m.Id.ToString(),
                    Sport = m.Sport,
                    League = m.League,
                    HomeTeam = m.HomeTeam,
                    AwayTeam = m.AwayTeam,
                    HomeScore = m.HomeScore ?? "",
                    AwayScore = m.AwayScore ?? "",
                    Status = m.Status,
                    Minute = m.Minute ?? "",
                    EventDate = m.MatchDate.ToString("o")
                }).ToList();
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Error loading from database");
                return new List<LiveMatchDto>();
            }
        }

        private List<LiveMatchDto> ParseEspnMatches(string json, string sport, string defaultLeague)
        {
            var matches = new List<LiveMatchDto>();

            try
            {
                using var doc = JsonDocument.Parse(json);
                var root = doc.RootElement;

                if (!root.TryGetProperty("events", out var events))
                    return matches;

                foreach (var evt in events.EnumerateArray())
                {
                    try
                    {
                        if (!evt.TryGetProperty("competitions", out var comps) || comps.GetArrayLength() == 0)
                            continue;

                        var competition = comps[0];
                        var competitors = competition.GetProperty("competitors");

                        string homeTeam = "", awayTeam = "", homeScore = "", awayScore = "";
                        string status = "UPCOMING";
                        string minute = "";
                        string league = defaultLeague;

                        foreach (var comp in competitors.EnumerateArray())
                        {
                            var teamName = comp.TryGetProperty("team", out var teamEl)
                                ? teamEl.GetProperty("displayName").GetString() ?? ""
                                : "";

                            var score = comp.TryGetProperty("score", out var s) ? s.GetString() ?? "" : "";
                            var homeAway = comp.TryGetProperty("homeAway", out var ha) ? ha.GetString() : "home";

                            if (homeAway == "home")
                            {
                                homeTeam = teamName;
                                homeScore = score;
                            }
                            else
                            {
                                awayTeam = teamName;
                                awayScore = score;
                            }
                        }

                        if (competition.TryGetProperty("status", out var statusObj))
                        {
                            var type = statusObj.GetProperty("type");
                            var state = type.TryGetProperty("state", out var st) ? st.GetString() : "";

                            status = state switch
                            {
                                "in" => "LIVE",
                                "post" => "FT",
                                _ => "UPCOMING"
                            };

                            if (type.TryGetProperty("shortDetail", out var shortDetail))
                                minute = shortDetail.GetString() ?? "";
                        }

                        string eventDate = "";
                        if (evt.TryGetProperty("date", out var dateEl))
                            eventDate = dateEl.GetString() ?? "";

                        matches.Add(new LiveMatchDto
                        {
                            Id = evt.TryGetProperty("id", out var idEl) ? idEl.GetString() ?? Guid.NewGuid().ToString() : Guid.NewGuid().ToString(),
                            Sport = sport,
                            League = league,
                            HomeTeam = homeTeam,
                            AwayTeam = awayTeam,
                            HomeScore = homeScore,
                            AwayScore = awayScore,
                            Status = status,
                            Minute = minute,
                            EventDate = eventDate
                        });
                    }
                    catch (Exception ex)
                    {
                        _logger.LogDebug($"Parse error: {ex.Message}");
                    }
                }
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Error parsing ESPN JSON");
            }

            return matches;
        }
    }
}