// Controllers/NewsController.cs
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using SportPulse.Api.Data;
using SportPulse.Api.Models;

namespace SportPulse.Api.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class NewsController : ControllerBase
    {
        private readonly AppDbContext _context;
        public NewsController(AppDbContext context) => _context = context;

        [HttpGet]
        public async Task<ActionResult<IEnumerable<News>>> GetNews()
            => await _context.News.OrderByDescending(n => n.PublishedAt).ToListAsync();
    }
}