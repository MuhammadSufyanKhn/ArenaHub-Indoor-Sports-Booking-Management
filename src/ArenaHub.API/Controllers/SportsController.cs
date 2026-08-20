using ArenaHub.Domain.DTOs;
using ArenaHub.Service.Interfaces;
using Microsoft.AspNetCore.Mvc;

namespace ArenaHub.API.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class SportsController : ControllerBase
    {
        private readonly ISportService _sportService;

        public SportsController(ISportService sportService)
        {
            _sportService = sportService;
        }

        /// <summary>
        /// GET /api/sports
        /// Retrieves all sports from SQL Server.
        /// </summary>
        [HttpGet]
        public async Task<IActionResult> GetAll([FromQuery] bool activeOnly = true)
        {
            var sports = await _sportService.GetAllSportsAsync(activeOnly);
            return Ok(ApiResponse<IEnumerable<SportDto>>.SuccessResponse(sports, "Sports retrieved successfully."));
        }

        /// <summary>
        /// GET /api/sports/{id}
        /// Retrieves a specific sport by ID from SQL Server.
        /// </summary>
        [HttpGet("{id:int}")]
        public async Task<IActionResult> GetById(int id)
        {
            var sport = await _sportService.GetSportByIdAsync(id);
            if (sport == null)
            {
                return NotFound(ApiResponse<SportDto>.FailureResponse($"Sport with ID {id} not found."));
            }

            return Ok(ApiResponse<SportDto>.SuccessResponse(sport, "Sport retrieved successfully."));
        }
    }
}
