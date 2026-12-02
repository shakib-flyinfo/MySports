// Models/News.cs
namespace SportPulse.Api.Models
{
    public class News
    {
        public int Id { get; set; }
        public string Title { get; set; } = string.Empty;
        public string Category { get; set; } = "Football";
        public string Excerpt { get; set; } = string.Empty;
        public string Author { get; set; } = string.Empty;
        public string? ImageUrl { get; set; }
        public string Source { get; set; } = "MySPorts";
        public DateTime PublishedAt { get; set; } = DateTime.UtcNow;
    }
}