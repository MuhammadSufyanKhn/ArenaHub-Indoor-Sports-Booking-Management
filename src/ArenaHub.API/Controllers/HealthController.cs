using Microsoft.AspNetCore.Mvc;

namespace ArenaHub.API.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class HealthController : ControllerBase
    {
        [HttpGet]
        public IActionResult GetHealth()
        {
            return Ok(new
            {
                Status = "Healthy",
                Application = "ArenaHub Indoor Sports Booking Web API",
                Environment = Environment.GetEnvironmentVariable("ASPNETCORE_ENVIRONMENT") ?? "Production",
                Timestamp = DateTime.UtcNow,
                Version = "1.0.0"
            });
        }
    }
}
