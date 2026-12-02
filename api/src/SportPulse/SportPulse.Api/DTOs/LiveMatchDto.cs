// DTOs/LiveMatchDto.cs
namespace SportPulse.Api.DTOs
{
    public class LiveMatchDto
    {
        public string Id { get; set; } = "";
        public string Sport { get; set; } = "";
        public string League { get; set; } = "";
        public string HomeTeam { get; set; } = "";
        public string AwayTeam { get; set; } = "";
        public string HomeScore { get; set; } = "";
        public string AwayScore { get; set; } = "";
        public string Status { get; set; } = "UPCOMING"; // LIVE, FT, UPCOMING
        public string Minute { get; set; } = "";
        public string EventDate { get; set; } = "";
    }
}