// Models/Match.cs
namespace SportPulse.Api.Models
{
    public class Match
    {
        public int Id { get; set; }
        public string League { get; set; } = string.Empty;
        public string HomeTeam { get; set; } = string.Empty;
        public string AwayTeam { get; set; } = string.Empty;
        public string? HomeScore { get; set; }
        public string? AwayScore { get; set; }
        public string Status { get; set; } = "UPCOMING"; // LIVE, FT, UPCOMING
        public string? Minute { get; set; }
        public string Sport { get; set; } = "Football";
        public DateTime MatchDate { get; set; } = DateTime.UtcNow;
        public string? Stadium { get; set; }
        public string? Referee { get; set; }
    }
}