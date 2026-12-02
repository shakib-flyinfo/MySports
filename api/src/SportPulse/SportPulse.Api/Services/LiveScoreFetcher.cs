// Services/LiveScoreFetcher.cs
using Microsoft.AspNetCore.SignalR;
using SportPulse.Api.Hubs;
using System.Text.Json;

namespace SportPulse.Api.Services
{
    public class LiveScoreFetcher : BackgroundService
    {
        private readonly IHttpClientFactory _httpClientFactory;
        private readonly IHubContext<LiveScoreHub> _hubContext;
        private readonly ILogger<LiveScoreFetcher> _logger;
        private readonly IConfiguration _configuration;

        // ESPN API এন্ডপয়েন্ট — প্রতিটি স্পোর্টসের জন্য
        private static readonly List<(string Sport, string Url)> SportsEndpoints = new()
        {
            // Football (Soccer)
            ("Football", "soccer/eng.1/scoreboard"),           // Premier League
            ("Football", "soccer/uefa.champions/scoreboard"),  // Champions League
            ("Football", "soccer/esp.1/scoreboard"),           // La Liga
            ("Football", "soccer/ger.1/scoreboard"),           // Bundesliga
            ("Football", "soccer/ita.1/scoreboard"),           // Serie A

            // Cricket
            ("Cricket", "cricket/8039/scoreboard"),            // ICC World Cup
            ("Cricket", "cricket/8048/scoreboard"),            // IPL

            // Basketball
            ("Basketball", "basketball/nba/scoreboard"),       // NBA
            ("Basketball", "basketball/mens-college-basketball/scoreboard"),

            // Tennis
            ("Tennis", "tennis/atp/scoreboard"),               // ATP

            // Formula 1
            ("Formula 1", "racing/f1/scoreboard"),             // F1

            // Hockey
            ("Hockey", "hockey/nhl/scoreboard"),               // NHL
        };

        public LiveScoreFetcher(
            IHttpClientFactory httpClientFactory,
            IHubContext<LiveScoreHub> hubContext,
            ILogger<LiveScoreFetcher> logger,
            IConfiguration configuration)
        {
            _httpClientFactory = httpClientFactory;
            _hubContext = hubContext;
            _logger = logger;
            _configuration = configuration;
        }

        protected override async Task ExecuteAsync(CancellationToken stoppingToken)
        {
            var interval = _configuration.GetValue<int>("SportsApi:RefreshIntervalSeconds", 30);
            var baseUrl = _configuration.GetValue<string>("SportsApi:BaseUrl");

            while (!stoppingToken.IsCancellationRequested)
            {
                var allMatches = new List<object>();

                // প্রতিটি স্পোর্টস এন্ডপয়েন্ট থেকে ডাটা আনুন
                foreach (var (sport, endpoint) in SportsEndpoints)
                {
                    try
                    {
                        var client = _httpClientFactory.CreateClient();
                        var url = $"{baseUrl}/{endpoint}";

                        _logger.LogInformation($"Fetching {sport} from {url}...");

                        var response = await client.GetAsync(url, stoppingToken);

                        if (response.IsSuccessStatusCode)
                        {
                            var json = await response.Content.ReadAsStringAsync(stoppingToken);
                            var matches = ParseEspnMatches(json, sport);
                            allMatches.AddRange(matches);

                            _logger.LogInformation($"  → {sport}: {matches.Count} matches");
                        }
                        else
                        {
                            _logger.LogWarning($"  → {sport}: HTTP {response.StatusCode}");
                        }
                    }
                    catch (Exception ex)
                    {
                        _logger.LogError(ex, $"Error fetching {sport}");
                    }
                }

                // SignalR দিয়ে সব ক্লায়েন্টকে পাঠান
                if (allMatches.Count > 0)
                {
                    await _hubContext.Clients.All.SendAsync("ReceiveLiveScores", allMatches, stoppingToken);
                    _logger.LogInformation($"✅ Sent {allMatches.Count} total matches to clients.");
                }
                else
                {
                    _logger.LogWarning("⚠️ No matches fetched from any sport.");
                }

                await Task.Delay(TimeSpan.FromSeconds(interval), stoppingToken);
            }
        }

        private List<object> ParseEspnMatches(string json, string sport)
        {
            var matches = new List<object>();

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
                        string league = evt.TryGetProperty("name", out var nameEl)
                            ? nameEl.GetString() ?? "" : "";

                        foreach (var comp in competitors.EnumerateArray())
                        {
                            var teamName = comp.TryGetProperty("team", out var teamEl)
                                ? teamEl.GetProperty("displayName").GetString() ?? ""
                                : "";

                            var score = comp.TryGetProperty("score", out var s)
                                ? s.GetString() ?? "" : "";

                            var homeAway = comp.TryGetProperty("homeAway", out var ha)
                                ? ha.GetString() : "home";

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

                        // স্ট্যাটাস পার্স
                        if (competition.TryGetProperty("status", out var statusObj))
                        {
                            var type = statusObj.GetProperty("type");
                            var state = type.TryGetProperty("state", out var st)
                                ? st.GetString() : "";

                            status = state switch
                            {
                                "in" => "LIVE",
                                "post" => "FT",
                                _ => "UPCOMING"
                            };

                            if (type.TryGetProperty("shortDetail", out var shortDetail))
                                minute = shortDetail.GetString() ?? "";
                        }

                        matches.Add(new
                        {
                            Id = evt.TryGetProperty("id", out var idEl) ? idEl.GetString() : Guid.NewGuid().ToString(),
                            Sport = sport,
                            League = league,
                            HomeTeam = homeTeam,
                            AwayTeam = awayTeam,
                            HomeScore = homeScore,
                            AwayScore = awayScore,
                            Status = status,
                            Minute = minute
                        });
                    }
                    catch (Exception ex)
                    {
                        _logger.LogWarning($"Error parsing an event: {ex.Message}");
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