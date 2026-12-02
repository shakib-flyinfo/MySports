// Controllers/MatchesController.cs
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using SportPulse.Api.Data;
using SportPulse.Api.Models;

namespace SportPulse.Api.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class MatchesController : ControllerBase
    {
        private readonly AppDbContext _context;
        public MatchesController(AppDbContext context) => _context = context;

        [HttpGet]
        public async Task<ActionResult<IEnumerable<Match>>> GetMatches()
            => await _context.Matches.ToListAsync();

        [HttpGet("live")]
        public async Task<ActionResult<IEnumerable<Match>>> GetLiveMatches()
            => await _context.Matches.Where(m => m.Status == "LIVE").ToListAsync();

        [HttpGet("{id}")]
        public async Task<ActionResult<Match>> GetMatch(int id)
        {
            var match = await _context.Matches.FindAsync(id);
            if (match == null) return NotFound();
            return match;
        }
    }
}