// Controllers/StandingsController.cs
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using SportPulse.Api.Data;
using SportPulse.Api.Models;

namespace SportPulse.Api.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class StandingsController : ControllerBase
    {
        private readonly AppDbContext _context;
        public StandingsController(AppDbContext context) => _context = context;

        [HttpGet]
        public async Task<ActionResult<IEnumerable<Standing>>> GetStandings()
            => await _context.Standings.OrderBy(s => s.Position).ToListAsync();
    }
}