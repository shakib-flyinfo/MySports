// Data/AppDbContext.cs
using Microsoft.EntityFrameworkCore;
using SportPulse.Api.Models;

namespace SportPulse.Api.Data
{
    public class AppDbContext : DbContext
    {
        public AppDbContext(DbContextOptions<AppDbContext> options) : base(options) { }

        public DbSet<Match> Matches { get; set; }
        public DbSet<Team> Teams { get; set; }
        public DbSet<News> News { get; set; }
        public DbSet<Standing> Standings { get; set; }

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            base.OnModelCreating(modelBuilder);

            // ==========================================
            // SEED DATA - MATCHES (Football, Cricket, Basketball)
            // ==========================================
            modelBuilder.Entity<Match>().HasData(
                // Live Football
                new Match { Id = 1, League = "UEFA Champions League", HomeTeam = "Real Madrid", AwayTeam = "Arsenal", HomeScore = "2", AwayScore = "1", Status = "LIVE", Minute = "67'", Sport = "Football", Stadium = "Santiago Bernabeu", Referee = "Michael Oliver" },
                new Match { Id = 2, League = "Bundesliga", HomeTeam = "Bayern Munich", AwayTeam = "Borussia Dortmund", HomeScore = "3", AwayScore = "2", Status = "LIVE", Minute = "78'", Sport = "Football", Stadium = "Allianz Arena", Referee = "Felix Brych" },
                new Match { Id = 3, League = "Premier League", HomeTeam = "Manchester City", AwayTeam = "Liverpool", HomeScore = "1", AwayScore = "1", Status = "LIVE", Minute = "45'", Sport = "Football", Stadium = "Etihad Stadium", Referee = "Anthony Taylor" },

                // Live Cricket
                new Match { Id = 4, League = "ICC T20 World Cup", HomeTeam = "Bangladesh", AwayTeam = "India", HomeScore = "176/8", AwayScore = "180/4", Status = "LIVE", Minute = "18.4 ov", Sport = "Cricket", Stadium = "Sher-e-Bangla", Referee = "Aleem Dar" },
                new Match { Id = 5, League = "IPL 2026", HomeTeam = "Mumbai Indians", AwayTeam = "Chennai Super Kings", HomeScore = "145/3", AwayScore = "150/5", Status = "LIVE", Minute = "16.2 ov", Sport = "Cricket", Stadium = "Wankhede", Referee = "Nitin Menon" },

                // Live Basketball
                new Match { Id = 6, League = "NBA", HomeTeam = "LA Lakers", AwayTeam = "Boston Celtics", HomeScore = "102", AwayScore = "98", Status = "LIVE", Minute = "Q4 02:15", Sport = "Basketball", Stadium = "Crypto.com Arena", Referee = "Scott Foster" },

                // Upcoming
                new Match { Id = 7, League = "Premier League", HomeTeam = "Manchester United", AwayTeam = "Chelsea", HomeScore = null, AwayScore = null, Status = "UPCOMING", Minute = "Today, 21:00", Sport = "Football", Stadium = "Old Trafford", Referee = "Paul Tierney" },
                new Match { Id = 8, League = "La Liga", HomeTeam = "FC Barcelona", AwayTeam = "Atletico Madrid", HomeScore = null, AwayScore = null, Status = "UPCOMING", Minute = "Tomorrow, 22:00", Sport = "Football", Stadium = "Camp Nou", Referee = "Mateu Lahoz" },
                new Match { Id = 9, League = "ICC T20 World Cup", HomeTeam = "Australia", AwayTeam = "England", HomeScore = null, AwayScore = null, Status = "UPCOMING", Minute = "Tomorrow, 14:00", Sport = "Cricket", Stadium = "MCG", Referee = "Kumar Dharmasena" },

                // Finished
                new Match { Id = 10, League = "Serie A", HomeTeam = "Inter Milan", AwayTeam = "AC Milan", HomeScore = "2", AwayScore = "2", Status = "FT", Minute = "FT", Sport = "Football", Stadium = "San Siro", Referee = "Daniele Orsato" },
                new Match { Id = 11, League = "NBA", HomeTeam = "Golden State Warriors", AwayTeam = "Chicago Bulls", HomeScore = "115", AwayScore = "108", Status = "FT", Minute = "FT", Sport = "Basketball", Stadium = "Chase Center", Referee = "Tony Brothers" }
            );

            // ==========================================
            // SEED DATA - TEAMS (Football, Cricket, Basketball, Tennis, F1)
            // ==========================================
            modelBuilder.Entity<Team>().HasData(
                // Football
                new Team { Id = 1, Name = "Real Madrid", Country = "Spain", Sport = "Football", Logo = "⚪", Color = "bg-white" },
                new Team { Id = 2, Name = "FC Barcelona", Country = "Spain", Sport = "Football", Logo = "🔴🔵", Color = "bg-blue-700" },
                new Team { Id = 3, Name = "Manchester United", Country = "England", Sport = "Football", Logo = "🔴", Color = "bg-red-600" },
                new Team { Id = 4, Name = "Manchester City", Country = "England", Sport = "Football", Logo = "🩵", Color = "bg-sky-500" },
                new Team { Id = 5, Name = "Liverpool FC", Country = "England", Sport = "Football", Logo = "🔴", Color = "bg-red-500" },
                new Team { Id = 6, Name = "Arsenal", Country = "England", Sport = "Football", Logo = "🔴⚪", Color = "bg-red-700" },
                new Team { Id = 7, Name = "Inter Miami", Country = "USA", Sport = "Football", Logo = "🩷", Color = "bg-pink-500" },
                new Team { Id = 8, Name = "PSG", Country = "France", Sport = "Football", Logo = "🔵", Color = "bg-blue-800" },
                new Team { Id = 9, Name = "Bayern Munich", Country = "Germany", Sport = "Football", Logo = "🔴", Color = "bg-red-700" },
                new Team { Id = 10, Name = "Al-Hilal", Country = "Saudi Arabia", Sport = "Football", Logo = "🔵", Color = "bg-blue-600" },

                // Cricket
                new Team { Id = 11, Name = "India", Country = "India", Sport = "Cricket", Logo = "🇮🇳", Color = "bg-blue-500" },
                new Team { Id = 12, Name = "Australia", Country = "Australia", Sport = "Cricket", Logo = "🇦🇺", Color = "bg-yellow-500" },
                new Team { Id = 13, Name = "Bangladesh", Country = "Bangladesh", Sport = "Cricket", Logo = "🇧🇩", Color = "bg-green-600" },
                new Team { Id = 14, Name = "England Cricket", Country = "England", Sport = "Cricket", Logo = "🏴", Color = "bg-blue-900" },

                // Basketball
                new Team { Id = 15, Name = "LA Lakers", Country = "USA", Sport = "Basketball", Logo = "🟣🟡", Color = "bg-purple-600" },
                new Team { Id = 16, Name = "Boston Celtics", Country = "USA", Sport = "Basketball", Logo = "🟢", Color = "bg-green-700" },
                new Team { Id = 17, Name = "Golden State Warriors", Country = "USA", Sport = "Basketball", Logo = "🔵🟡", Color = "bg-blue-600" },

                // Tennis
                new Team { Id = 18, Name = "Novak Djokovic", Country = "Serbia", Sport = "Tennis", Logo = "🎾", Color = "bg-blue-400" },
                new Team { Id = 19, Name = "Carlos Alcaraz", Country = "Spain", Sport = "Tennis", Logo = "🎾", Color = "bg-red-400" },

                // F1
                new Team { Id = 20, Name = "Red Bull Racing", Country = "Austria", Sport = "Formula 1", Logo = "🏎️", Color = "bg-blue-900" },
                new Team { Id = 21, Name = "Ferrari", Country = "Italy", Sport = "Formula 1", Logo = "🏎️", Color = "bg-red-600" }
            );

            // ==========================================
            // SEED DATA - NEWS (Football, Cricket, F1, Basketball)
            // ==========================================
            modelBuilder.Entity<News>().HasData(
                new News { Id = 1, Title = "Bellingham Orchestrates Bernabeu Comeback as Tactical Masterclass Stuns Gunners", Category = "Football", Excerpt = "Full tactical breakdown, expected goals (xG) chart, and post-match manager press conference quotes from Madrid.", Author = "Marcus Vance", Source = "Marca", ImageUrl = "https://images.unsplash.com/photo-1522778119026-d647f0596c20?w=800&q=80" },
                new News { Id = 2, Title = "Bangladesh Pace Attack Climbs to All-Time High in White-Ball Power Rankings", Category = "Cricket", Excerpt = "Three seamers now feature in the global top 10 following a dominant series sweep.", Author = "Rashed Khan", Source = "ICC", ImageUrl = "https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?w=800&q=80" },
                new News { Id = 3, Title = "Las Vegas Night Race Preview: Tire Graining & Cold Track Temps Hold the Key", Category = "Formula 1", Excerpt = "Data analysis on sector times and predicted pit-stop windows for the weekend.", Author = "Elena Rossi", Source = "F1", ImageUrl = "https://images.unsplash.com/photo-1504707748692-419802cf939d?w=800&q=80" },
                new News { Id = 4, Title = "Tatum's 40-Point Masterclass Lifts Celtics Past Lakers in Overtime Thriller", Category = "Basketball", Excerpt = "The Celtics forward continues his MVP-caliber season with another dominant performance.", Author = "James Carter", Source = "ESPN", ImageUrl = "https://images.unsplash.com/photo-1546519638-68e109498ffc?w=800&q=80" },
                new News { Id = 5, Title = "Djokovic Advances to Semifinals After Grueling Five-Set Battle", Category = "Tennis", Excerpt = "The Serbian star showed his championship pedigree in a match that lasted over four hours.", Author = "Sofia Martinez", Source = "ATP", ImageUrl = "https://images.unsplash.com/photo-1595435934249-5df7ed86e1c0?w=800&q=80" },
                new News { Id = 6, Title = "Premier League Title Race Heats Up as Top Three Drop Points", Category = "Football", Excerpt = "A weekend of upsets sees the title race blown wide open with only five points separating the top three.", Author = "David Smith", Source = "Sky Sports", ImageUrl = "https://images.unsplash.com/photo-1518091043644-c1d4457512c6?w=800&q=80" }
            );

            // ==========================================
            // SEED DATA - STANDINGS (Premier League, La Liga)
            // ==========================================
            modelBuilder.Entity<Standing>().HasData(
                // Premier League Standings
                new Standing { Id = 1, League = "Premier League", Position = 1, Team = "Liverpool", Logo = "🔴", MatchesPlayed = 12, Won = 10, Drawn = 1, Lost = 1, GoalDifference = 18, Points = 31 },
                new Standing { Id = 2, League = "Premier League", Position = 2, Team = "Manchester City", Logo = "🩵", MatchesPlayed = 12, Won = 9, Drawn = 2, Lost = 1, GoalDifference = 15, Points = 29 },
                new Standing { Id = 3, League = "Premier League", Position = 3, Team = "Arsenal", Logo = "🔴⚪", MatchesPlayed = 12, Won = 8, Drawn = 3, Lost = 1, GoalDifference = 14, Points = 27 },
                new Standing { Id = 4, League = "Premier League", Position = 4, Team = "Chelsea", Logo = "🔵", MatchesPlayed = 12, Won = 7, Drawn = 3, Lost = 2, GoalDifference = 9, Points = 24 },
                new Standing { Id = 5, League = "Premier League", Position = 5, Team = "Aston Villa", Logo = "🟣", MatchesPlayed = 12, Won = 6, Drawn = 4, Lost = 2, GoalDifference = 6, Points = 22 },

                // La Liga Standings
                new Standing { Id = 6, League = "La Liga", Position = 1, Team = "Real Madrid", Logo = "⚪", MatchesPlayed = 13, Won = 11, Drawn = 1, Lost = 1, GoalDifference = 22, Points = 34 },
                new Standing { Id = 7, League = "La Liga", Position = 2, Team = "FC Barcelona", Logo = "🔴🔵", MatchesPlayed = 13, Won = 10, Drawn = 2, Lost = 1, GoalDifference = 19, Points = 32 },
                new Standing { Id = 8, League = "La Liga", Position = 3, Team = "Atletico Madrid", Logo = "🔴⚪", MatchesPlayed = 13, Won = 9, Drawn = 2, Lost = 2, GoalDifference = 14, Points = 29 },
                new Standing { Id = 9, League = "La Liga", Position = 4, Team = "Real Betis", Logo = "🟢", MatchesPlayed = 13, Won = 7, Drawn = 3, Lost = 3, GoalDifference = 5, Points = 24 },
                new Standing { Id = 10, League = "La Liga", Position = 5, Team = "Real Sociedad", Logo = "🔵⚪", MatchesPlayed = 13, Won = 6, Drawn = 3, Lost = 4, GoalDifference = 2, Points = 21 }
            );
        }
    }
}