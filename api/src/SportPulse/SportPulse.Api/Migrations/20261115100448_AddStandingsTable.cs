using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

#pragma warning disable CA1814 // Prefer jagged arrays over multidimensional

namespace SportPulse.Api.Migrations
{
    /// <inheritdoc />
    public partial class AddStandingsTable : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.CreateTable(
                name: "Matches",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    League = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    HomeTeam = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    AwayTeam = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    HomeScore = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    AwayScore = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    Status = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    Minute = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    Sport = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    MatchDate = table.Column<DateTime>(type: "datetime2", nullable: false),
                    Stadium = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    Referee = table.Column<string>(type: "nvarchar(max)", nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Matches", x => x.Id);
                });

            migrationBuilder.CreateTable(
                name: "News",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    Title = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    Category = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    Excerpt = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    Author = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    ImageUrl = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    Source = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    PublishedAt = table.Column<DateTime>(type: "datetime2", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_News", x => x.Id);
                });

            migrationBuilder.CreateTable(
                name: "Standings",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    League = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    Position = table.Column<int>(type: "int", nullable: false),
                    Team = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    Logo = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    MatchesPlayed = table.Column<int>(type: "int", nullable: false),
                    Won = table.Column<int>(type: "int", nullable: false),
                    Drawn = table.Column<int>(type: "int", nullable: false),
                    Lost = table.Column<int>(type: "int", nullable: false),
                    GoalDifference = table.Column<int>(type: "int", nullable: false),
                    Points = table.Column<int>(type: "int", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Standings", x => x.Id);
                });

            migrationBuilder.CreateTable(
                name: "Teams",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    Name = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    Country = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    Sport = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    Logo = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    Color = table.Column<string>(type: "nvarchar(max)", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Teams", x => x.Id);
                });

            migrationBuilder.InsertData(
                table: "Matches",
                columns: new[] { "Id", "AwayScore", "AwayTeam", "HomeScore", "HomeTeam", "League", "MatchDate", "Minute", "Referee", "Sport", "Stadium", "Status" },
                values: new object[,]
                {
                    { 1, "1", "Arsenal", "2", "Real Madrid", "UEFA Champions League", new DateTime(2026, 11, 15, 10, 4, 48, 113, DateTimeKind.Utc).AddTicks(4175), "67'", "Michael Oliver", "Football", "Santiago Bernabeu", "LIVE" },
                    { 2, "180/4", "India", "176/8", "Bangladesh", "ICC T20 Series", new DateTime(2026, 11, 15, 10, 4, 48, 113, DateTimeKind.Utc).AddTicks(4183), "18.4 ov", "Aleem Dar", "Cricket", "Sher-e-Bangla", "LIVE" },
                    { 3, "2", "Borussia Dortmund", "3", "Bayern Munich", "Bundesliga", new DateTime(2026, 11, 15, 10, 4, 48, 113, DateTimeKind.Utc).AddTicks(4185), "78'", null, "Football", "Allianz Arena", "LIVE" }
                });

            migrationBuilder.InsertData(
                table: "News",
                columns: new[] { "Id", "Author", "Category", "Excerpt", "ImageUrl", "PublishedAt", "Source", "Title" },
                values: new object[,]
                {
                    { 1, "Marcus Vance", "Football", "Full tactical breakdown", "https://images.unsplash.com/photo-1522778119026-d647f0596c20?w=800&q=80", new DateTime(2026, 11, 15, 10, 4, 48, 113, DateTimeKind.Utc).AddTicks(4385), "Marca", "Bellingham Orchestrates Bernabeu Comeback" },
                    { 2, "Rashed Khan", "Cricket", "Three seamers in top 10", "https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?w=800&q=80", new DateTime(2026, 11, 15, 10, 4, 48, 113, DateTimeKind.Utc).AddTicks(4387), "ICC", "Bangladesh Pace Attack Climbs" }
                });

            migrationBuilder.InsertData(
                table: "Standings",
                columns: new[] { "Id", "Drawn", "GoalDifference", "League", "Logo", "Lost", "MatchesPlayed", "Points", "Position", "Team", "Won" },
                values: new object[,]
                {
                    { 1, 1, 15, "Premier League", "🔴", 1, 11, 28, 1, "Liverpool", 9 },
                    { 2, 2, 13, "Premier League", "🩵", 1, 11, 26, 2, "Manchester City", 8 },
                    { 3, 3, 12, "Premier League", "🔴⚪", 1, 11, 24, 3, "Arsenal", 7 },
                    { 4, 3, 8, "Premier League", "🔵", 2, 11, 21, 4, "Chelsea", 6 },
                    { 5, 2, 4, "Premier League", "🟣", 3, 11, 20, 5, "Aston Villa", 6 }
                });

            migrationBuilder.InsertData(
                table: "Teams",
                columns: new[] { "Id", "Color", "Country", "Logo", "Name", "Sport" },
                values: new object[,]
                {
                    { 1, "bg-white", "Spain", "⚪", "Real Madrid", "Football" },
                    { 2, "bg-blue-700", "Spain", "🔴🔵", "FC Barcelona", "Football" },
                    { 3, "bg-blue-500", "India", "🇮🇳", "India", "Cricket" }
                });
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropTable(
                name: "Matches");

            migrationBuilder.DropTable(
                name: "News");

            migrationBuilder.DropTable(
                name: "Standings");

            migrationBuilder.DropTable(
                name: "Teams");
        }
    }
}
