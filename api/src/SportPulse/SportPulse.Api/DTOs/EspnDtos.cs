namespace SportPulse.Api.DTOs
{
    public class EspnSportDto
    {
        public string Id { get; set; } = "";
        public string Name { get; set; } = "";
        public string Slug { get; set; } = "";
        public List<EspnLeagueDto> Leagues { get; set; } = new();
    }

    public class EspnLeagueDto
    {
        public string Id { get; set; } = "";
        public string Name { get; set; } = "";
        public string Slug { get; set; } = "";
        public string ShortName { get; set; } = "";
        public string? LogoUrl { get; set; }
        public List<EspnEventDto> Events { get; set; } = new();
    }

    public class EspnEventDto
    {
        public string Id { get; set; } = "";
        public string Name { get; set; } = "";
        public string ShortName { get; set; } = "";
        public DateTime Date { get; set; }
        public string Status { get; set; } = ""; // in, post, pre
        public string StatusDetail { get; set; } = "";
        public string Venue { get; set; } = "";
        public string EventType { get; set; } = ""; // Test, ODI, T20, etc.
        public EspnTeamDto HomeTeam { get; set; } = new();
        public EspnTeamDto AwayTeam { get; set; } = new();
    }

    public class EspnTeamDto
    {
        public string Id { get; set; } = "";
        public string Name { get; set; } = "";
        public string Abbreviation { get; set; } = "";
        public string Score { get; set; } = "";
        public string? LogoUrl { get; set; }
    }
}