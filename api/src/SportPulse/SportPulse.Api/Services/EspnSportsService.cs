// Services/EspnSportsService.cs
using Microsoft.AspNetCore.SignalR;
using SportPulse.Api.DTOs;
using SportPulse.Api.Hubs;
using System.Text.Json;

namespace SportPulse.Api.Services
{
    public class EspnSportsService : BackgroundService
    {
        private readonly IHttpClientFactory _httpClientFactory;
        private readonly IHubContext<LiveScoreHub> _hubContext;
        private readonly ILogger<EspnSportsService> _logger;

        private static readonly List<(string Sport, string League, string Url)> ScoreboardEndpoints = new()
        {
            ("Football", "Premier League", "soccer/eng.1/scoreboard"),
            ("Football", "La Liga", "soccer/esp.1/scoreboard"),
            ("Football", "Serie A", "soccer/ita.1/scoreboard"),
            ("Football", "Bundesliga", "soccer/ger.1/scoreboard"),
            ("Football", "Ligue 1", "soccer/fra.1/scoreboard"),
            ("Football", "Champions League", "soccer/uefa.champions/scoreboard"),
            ("Football", "Europa League", "soccer/uefa.europa/scoreboard"),
            ("Football", "MLS", "soccer/usa.1/scoreboard"),
            ("Football", "Saudi Pro League", "soccer/ksa.1/scoreboard"),
            ("Football", "Indian Super League", "soccer/ind.1/scoreboard"),
            ("Cricket", "ICC World Cup", "cricket/8039/scoreboard"),
            ("Cricket", "IPL", "cricket/8048/scoreboard"),
            ("Cricket", "Big Bash League", "cricket/8044/scoreboard"),
            ("Cricket", "The Ashes", "cricket/8042/scoreboard"),
            ("Basketball", "NBA", "basketball/nba/scoreboard"),
            ("Basketball", "College Basketball", "basketball/mens-college-basketball/scoreboard"),
            ("Tennis", "ATP", "tennis/atp/scoreboard"),
            ("Formula 1", "F1", "racing/f1/scoreboard"),
        };

        private const string BaseUrl = "https://site.api.espn.com/apis/site/v2/sports";

        public EspnSportsService(
            IHttpClientFactory httpClientFactory,
            IHubContext<LiveScoreHub> hubContext,
            ILogger<EspnSportsService> logger)
        {
            _httpClientFactory = httpClientFactory;
            _hubContext = hubContext;
            _logger = logger;
        }

        protected override async Task ExecuteAsync(CancellationToken stoppingToken)
        {
            await Task.Delay(5000, stoppingToken);

            while (!stoppingToken.IsCancellationRequested)
            {
                try
                {
                    var sports = await FetchSportsAsync();
                    _logger.LogInformation($"✅ Sending {sports.Count} sports with {sports.Sum(s => s.Leagues.Count)} leagues to clients");
                    await _hubContext.Clients.All.SendAsync("ReceiveSports", sports, stoppingToken);
                }
                catch (Exception ex)
                {
                    _logger.LogError(ex, "Error fetching ESPN sports");
                }

                await Task.Delay(TimeSpan.FromMinutes(3), stoppingToken);
            }
        }

        public async Task<List<EspnSportDto>> FetchSportsAsync()
        {
            var sportDict = new Dictionary<string, EspnSportDto>();

            foreach (var (sport, league, endpoint) in ScoreboardEndpoints)
            {
                try
                {
                    var client = _httpClientFactory.CreateClient();
                    client.Timeout = TimeSpan.FromSeconds(10);
                    var url = $"{BaseUrl}/{endpoint}";
                    var response = await client.GetAsync(url);

                    _logger.LogInformation($"ESPN {sport} - {league}: HTTP {(int)response.StatusCode}");

                    if (!response.IsSuccessStatusCode) continue;

                    var json = await response.Content.ReadAsStringAsync();
                    using var doc = JsonDocument.Parse(json);
                    var root = doc.RootElement;

                    if (!sportDict.ContainsKey(sport))
                    {
                        sportDict[sport] = new EspnSportDto
                        {
                            Id = sport.ToLower().Replace(" ", "-"),
                            Name = sport,
                            Slug = sport.ToLower().Replace(" ", "-")
                        };
                    }

                    var leagueDto = new EspnLeagueDto
                    {
                        Id = league.ToLower().Replace(" ", "-"),
                        Name = league,
                        Slug = league.ToLower().Replace(" ", "-"),
                        ShortName = league
                    };

                    if (root.TryGetProperty("leagues", out var leagues) && leagues.GetArrayLength() > 0)
                    {
                        var leagueInfo = leagues[0];
                        if (leagueInfo.TryGetProperty("logos", out var logos) && logos.GetArrayLength() > 0)
                        {
                            leagueDto.LogoUrl = logos[0].TryGetProperty("href", out var href) ? href.GetString() : null;
                        }
                    }

                    if (root.TryGetProperty("events", out var events))
                    {
                        foreach (var evt in events.EnumerateArray())
                        {
                            var eventDto = ParseEvent(evt);
                            if (eventDto != null) leagueDto.Events.Add(eventDto);
                        }
                    }

                    if (leagueDto.Events.Count > 0)
                    {
                        sportDict[sport].Leagues.Add(leagueDto);
                    }
                }
                catch (Exception ex)
                {
                    _logger.LogDebug($"Skip {sport} - {league}: {ex.Message}");
                }
            }

            var result = sportDict.Values.Where(s => s.Leagues.Count > 0).ToList();
            _logger.LogInformation($"📊 Total: {result.Count} sports, {result.Sum(s => s.Leagues.Count)} leagues, {result.Sum(s => s.Leagues.Sum(l => l.Events.Count))} matches");

            return result;
        }

        private EspnEventDto? ParseEvent(JsonElement evt)
        {
            try
            {
                var eventDto = new EspnEventDto
                {
                    Id = evt.TryGetProperty("id", out var id) ? id.GetString() ?? "" : "",
                    Name = evt.TryGetProperty("name", out var nm) ? nm.GetString() ?? "" : "",
                    ShortName = evt.TryGetProperty("shortName", out var sn) ? sn.GetString() ?? "" : "",
                    Venue = evt.TryGetProperty("location", out var loc) ? loc.GetString() ?? "" : "",
                    EventType = evt.TryGetProperty("eventType", out var et) ? et.GetString() ?? "" : ""
                };

                if (evt.TryGetProperty("date", out var date))
                {
                    eventDto.Date = date.GetDateTime();
                }

                if (evt.TryGetProperty("competitions", out var comps) && comps.GetArrayLength() > 0)
                {
                    var comp = comps[0];
                    if (comp.TryGetProperty("status", out var statusObj))
                    {
                        var type = statusObj.GetProperty("type");
                        eventDto.Status = type.TryGetProperty("state", out var st) ? st.GetString() ?? "" : "";
                        eventDto.StatusDetail = type.TryGetProperty("shortDetail", out var sd) ? sd.GetString() ?? "" : "";
                    }

                    if (comp.TryGetProperty("competitors", out var competitors))
                    {
                        foreach (var c in competitors.EnumerateArray())
                        {
                            var teamDto = new EspnTeamDto
                            {
                                Id = c.TryGetProperty("id", out var tid) ? tid.GetString() ?? "" : "",
                                Name = c.TryGetProperty("team", out var team) && team.TryGetProperty("displayName", out var tn) ? tn.GetString() ?? "" : "",
                                Abbreviation = c.TryGetProperty("team", out var team2) && team2.TryGetProperty("abbreviation", out var ab) ? ab.GetString() ?? "" : "",
                                Score = c.TryGetProperty("score", out var sc) ? sc.GetString() ?? "" : "",
                                LogoUrl = c.TryGetProperty("team", out var team3) && team3.TryGetProperty("logo", out var lg) ? lg.GetString() : null
                            };

                            if (c.TryGetProperty("homeAway", out var ha) && ha.GetString() == "home")
                                eventDto.HomeTeam = teamDto;
                            else
                                eventDto.AwayTeam = teamDto;
                        }
                    }
                }

                return eventDto;
            }
            catch
            {
                return null;
            }
        }
    }
}