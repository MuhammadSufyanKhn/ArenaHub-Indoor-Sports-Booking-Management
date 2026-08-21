using ArenaHub.Domain.DTOs;
using ArenaHub.Service.Interfaces;
using Microsoft.AspNetCore.Mvc;

namespace ArenaHub.API.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class AvailabilityController : ControllerBase
    {
        private readonly IAvailabilityService _availabilityService;

        public AvailabilityController(IAvailabilityService availabilityService)
        {
            _availabilityService = availabilityService;
        }

        /// <summary>
        /// GET /api/availability?turfId={id}&amp;date={date}&amp;durationHours={durationHours}
        /// Calculates authoritative real-time slot availability using SQL Server data.
        /// </summary>
        [HttpGet]
        public async Task<IActionResult> GetAvailability(
            [FromQuery] int turfId,
            [FromQuery] string? date = null,
            [FromQuery] int durationHours = 1)
        {
            if (turfId <= 0)
            {
                return BadRequest(ApiResponse<AvailabilityResponseDto>.FailureResponse("Valid turfId query parameter is required."));
            }

            DateOnly targetDate;
            if (string.IsNullOrWhiteSpace(date))
            {
                targetDate = DateOnly.FromDateTime(DateTime.Today);
            }
            else if (!DateOnly.TryParse(date, out targetDate))
            {
                return BadRequest(ApiResponse<AvailabilityResponseDto>.FailureResponse("Invalid date format. Please use YYYY-MM-DD format (e.g. 2026-08-22)."));
            }

            var result = await _availabilityService.GetTurfAvailabilityAsync(turfId, targetDate, durationHours);
            if (!result.Success)
            {
                if (result.Message.Contains("not found"))
                {
                    return NotFound(result);
                }
                return BadRequest(result);
            }

            return Ok(result);
        }
    }
}
