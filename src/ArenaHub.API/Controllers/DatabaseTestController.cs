using ArenaHub.Infrastructure.Data;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace ArenaHub.API.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class DatabaseTestController : ControllerBase
    {
        private readonly ApplicationDbContext _dbContext;
        private readonly ILogger<DatabaseTestController> _logger;

        public DatabaseTestController(ApplicationDbContext dbContext, ILogger<DatabaseTestController> logger)
        {
            _dbContext = dbContext;
            _logger = logger;
        }

        [HttpGet("status")]
        public async Task<IActionResult> GetDatabaseStatus()
        {
            try
            {
                // Verify connection
                bool canConnect = await _dbContext.Database.CanConnectAsync();

                if (!canConnect)
                {
                    return StatusCode(500, new
                    {
                        Success = false,
                        Message = "Database connection failed. Unable to reach SQL Server."
                    });
                }

                // Query seeded records
                var sports = await _dbContext.Sports
                    .Select(s => new { s.Id, s.Name, s.IsActive })
                    .ToListAsync();

                var turfTypes = await _dbContext.TurfTypes
                    .Select(tt => new { tt.Id, tt.Name, tt.IsActive })
                    .ToListAsync();

                var turfs = await _dbContext.Turfs
                    .Include(t => t.Sport)
                    .Include(t => t.TurfType)
                    .Select(t => new {
                        t.Id,
                        t.Name,
                        SportName = t.Sport.Name,
                        TurfTypeName = t.TurfType.Name,
                        t.HourlyRate,
                        t.Capacity
                    })
                    .ToListAsync();

                var settingsCount = await _dbContext.Settings.CountAsync();
                var adminUsersCount = await _dbContext.AdminUsers.CountAsync();

                _logger.LogInformation("Successfully connected to SQL Server ArenaHubDb and read {SportsCount} sports and {TurfsCount} turfs.", sports.Count, turfs.Count);

                return Ok(new
                {
                    Success = true,
                    Message = "Successfully connected to SQL Server ArenaHubDb and queried EF Core entities.",
                    CanConnect = canConnect,
                    Counts = new
                    {
                        Sports = sports.Count,
                        TurfTypes = turfTypes.Count,
                        Turfs = turfs.Count,
                        Settings = settingsCount,
                        AdminUsers = adminUsersCount
                    },
                    Data = new
                    {
                        Sports = sports,
                        TurfTypes = turfTypes,
                        Turfs = turfs
                    }
                });
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Error while testing database connection to ArenaHubDb.");

                return StatusCode(500, new
                {
                    Success = false,
                    Message = "An error occurred while connecting to or querying SQL Server.",
                    Error = ex.Message,
                    InnerError = ex.InnerException?.Message
                });
            }
        }
    }
}
