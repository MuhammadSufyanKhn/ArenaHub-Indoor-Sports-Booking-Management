using ArenaHub.Domain.DTOs;
using ArenaHub.Service.Interfaces;
using Microsoft.AspNetCore.Mvc;

namespace ArenaHub.API.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class TurfsController : ControllerBase
    {
        private readonly ITurfService _turfService;

        public TurfsController(ITurfService turfService)
        {
            _turfService = turfService;
        }

        /// <summary>
        /// GET /api/turfs
        /// Retrieves all turfs from SQL Server with optional filtering.
        /// </summary>
        [HttpGet]
        public async Task<IActionResult> GetAll([FromQuery] int? sportId, [FromQuery] int? turfTypeId, [FromQuery] bool activeOnly = true)
        {
            var turfs = await _turfService.GetAllTurfsAsync(sportId, turfTypeId, activeOnly);
            return Ok(ApiResponse<IEnumerable<TurfDto>>.SuccessResponse(turfs, "Turfs retrieved successfully."));
        }

        /// <summary>
        /// GET /api/turfs/{id}
        /// Retrieves a specific turf by ID from SQL Server.
        /// </summary>
        [HttpGet("{id:int}")]
        public async Task<IActionResult> GetById(int id)
        {
            var turf = await _turfService.GetTurfByIdAsync(id);
            if (turf == null)
            {
                return NotFound(ApiResponse<TurfDto>.FailureResponse($"Turf with ID {id} not found."));
            }

            return Ok(ApiResponse<TurfDto>.SuccessResponse(turf, "Turf retrieved successfully."));
        }

        /// <summary>
        /// POST /api/turfs
        /// Creates a new turf in SQL Server.
        /// </summary>
        [HttpPost]
        public async Task<IActionResult> Create([FromBody] CreateTurfDto dto)
        {
            var result = await _turfService.CreateTurfAsync(dto);
            if (!result.Success)
            {
                return BadRequest(result);
            }

            return CreatedAtAction(nameof(GetById), new { id = result.Data!.Id }, result);
        }

        /// <summary>
        /// PUT /api/turfs/{id}
        /// Updates an existing turf in SQL Server.
        /// </summary>
        [HttpPut("{id:int}")]
        public async Task<IActionResult> Update(int id, [FromBody] UpdateTurfDto dto)
        {
            var result = await _turfService.UpdateTurfAsync(id, dto);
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

        /// <summary>
        /// DELETE /api/turfs/{id}
        /// Deactivates / soft-deletes a turf in SQL Server.
        /// </summary>
        [HttpDelete("{id:int}")]
        public async Task<IActionResult> Delete(int id)
        {
            var result = await _turfService.DeleteTurfAsync(id);
            if (!result.Success)
            {
                return NotFound(result);
            }

            return Ok(result);
        }
    }
}
