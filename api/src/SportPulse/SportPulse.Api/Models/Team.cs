// Models/Team.cs
namespace SportPulse.Api.Models
{
    public class Team
    {
        public int Id { get; set; }
        public string Name { get; set; } = string.Empty;
        public string Country { get; set; } = string.Empty;
        public string Sport { get; set; } = "Football";
        public string Logo { get; set; } = "⚪";
        public string Color { get; set; } = "bg-slate-500";
    }
}