using ArenaHub.Domain.DTOs;
using ArenaHub.Domain.Entities;
using ArenaHub.Infrastructure.Data;
using ArenaHub.Service.Interfaces;
using Microsoft.EntityFrameworkCore;

namespace ArenaHub.Service.Implementations
{
    public class TurfService : ITurfService
    {
        private readonly ApplicationDbContext _dbContext;

        public TurfService(ApplicationDbContext dbContext)
        {
            _dbContext = dbContext;
        }

        public async Task<IEnumerable<TurfDto>> GetAllTurfsAsync(int? sportId = null, int? turfTypeId = null, bool activeOnly = true)
        {
            var query = _dbContext.Turfs
                .AsNoTracking()
                .Include(t => t.Sport)
                .Include(t => t.TurfType)
                .AsQueryable();

            if (activeOnly)
            {
                query = query.Where(t => t.IsActive);
            }

            if (sportId.HasValue && sportId.Value > 0)
            {
                query = query.Where(t => t.SportId == sportId.Value);
            }

            if (turfTypeId.HasValue && turfTypeId.Value > 0)
            {
                query = query.Where(t => t.TurfTypeId == turfTypeId.Value);
            }

            return await query
                .Select(t => new TurfDto
                {
                    Id = t.Id,
                    SportId = t.SportId,
                    SportName = t.Sport.Name,
                    TurfTypeId = t.TurfTypeId,
                    TurfTypeName = t.TurfType.Name,
                    Name = t.Name,
                    Location = t.Location,
                    HourlyRate = t.HourlyRate,
                    Capacity = t.Capacity,
                    ImageUrl = t.ImageUrl,
                    Description = t.Description,
                    IsActive = t.IsActive,
                    CreatedAt = t.CreatedAt,
                    UpdatedAt = t.UpdatedAt
                })
                .ToListAsync();
        }

        public async Task<TurfDto?> GetTurfByIdAsync(int id)
        {
            return await _dbContext.Turfs
                .AsNoTracking()
                .Include(t => t.Sport)
                .Include(t => t.TurfType)
                .Where(t => t.Id == id)
                .Select(t => new TurfDto
                {
                    Id = t.Id,
                    SportId = t.SportId,
                    SportName = t.Sport.Name,
                    TurfTypeId = t.TurfTypeId,
                    TurfTypeName = t.TurfType.Name,
                    Name = t.Name,
                    Location = t.Location,
                    HourlyRate = t.HourlyRate,
                    Capacity = t.Capacity,
                    ImageUrl = t.ImageUrl,
                    Description = t.Description,
                    IsActive = t.IsActive,
                    CreatedAt = t.CreatedAt,
                    UpdatedAt = t.UpdatedAt
                })
                .FirstOrDefaultAsync();
        }

        public async Task<ApiResponse<TurfDto>> CreateTurfAsync(CreateTurfDto dto)
        {
            var validationErrors = new List<string>();

            if (string.IsNullOrWhiteSpace(dto.Name))
                validationErrors.Add("Turf name is required.");

            if (string.IsNullOrWhiteSpace(dto.Location))
                validationErrors.Add("Location is required.");

            if (dto.HourlyRate <= 0)
                validationErrors.Add("Hourly rate must be greater than 0.");

            if (dto.Capacity <= 0)
                validationErrors.Add("Capacity must be greater than 0.");

            var sportExists = await _dbContext.Sports.AnyAsync(s => s.Id == dto.SportId);
            if (!sportExists)
                validationErrors.Add($"Sport with ID {dto.SportId} does not exist.");

            var turfTypeExists = await _dbContext.TurfTypes.AnyAsync(tt => tt.Id == dto.TurfTypeId);
            if (!turfTypeExists)
                validationErrors.Add($"TurfType with ID {dto.TurfTypeId} does not exist.");

            if (validationErrors.Count > 0)
            {
                return ApiResponse<TurfDto>.FailureResponse("Validation failed when creating turf.", validationErrors);
            }

            var turf = new Turf
            {
                SportId = dto.SportId,
                TurfTypeId = dto.TurfTypeId,
                Name = dto.Name.Trim(),
                Location = dto.Location.Trim(),
                HourlyRate = dto.HourlyRate,
                Capacity = dto.Capacity,
                ImageUrl = dto.ImageUrl?.Trim(),
                Description = dto.Description?.Trim(),
                IsActive = dto.IsActive,
                CreatedAt = DateTime.UtcNow
            };

            _dbContext.Turfs.Add(turf);
            await _dbContext.SaveChangesAsync();

            var createdDto = await GetTurfByIdAsync(turf.Id);
            return ApiResponse<TurfDto>.SuccessResponse(createdDto!, "Turf created successfully.");
        }

        public async Task<ApiResponse<TurfDto>> UpdateTurfAsync(int id, UpdateTurfDto dto)
        {
            var turf = await _dbContext.Turfs.FirstOrDefaultAsync(t => t.Id == id);
            if (turf == null)
            {
                return ApiResponse<TurfDto>.FailureResponse($"Turf with ID {id} not found.");
            }

            var validationErrors = new List<string>();

            if (string.IsNullOrWhiteSpace(dto.Name))
                validationErrors.Add("Turf name is required.");

            if (string.IsNullOrWhiteSpace(dto.Location))
                validationErrors.Add("Location is required.");

            if (dto.HourlyRate <= 0)
                validationErrors.Add("Hourly rate must be greater than 0.");

            if (dto.Capacity <= 0)
                validationErrors.Add("Capacity must be greater than 0.");

            var sportExists = await _dbContext.Sports.AnyAsync(s => s.Id == dto.SportId);
            if (!sportExists)
                validationErrors.Add($"Sport with ID {dto.SportId} does not exist.");

            var turfTypeExists = await _dbContext.TurfTypes.AnyAsync(tt => tt.Id == dto.TurfTypeId);
            if (!turfTypeExists)
                validationErrors.Add($"TurfType with ID {dto.TurfTypeId} does not exist.");

            if (validationErrors.Count > 0)
            {
                return ApiResponse<TurfDto>.FailureResponse("Validation failed when updating turf.", validationErrors);
            }

            turf.SportId = dto.SportId;
            turf.TurfTypeId = dto.TurfTypeId;
            turf.Name = dto.Name.Trim();
            turf.Location = dto.Location.Trim();
            turf.HourlyRate = dto.HourlyRate;
            turf.Capacity = dto.Capacity;
            turf.ImageUrl = dto.ImageUrl?.Trim();
            turf.Description = dto.Description?.Trim();
            turf.IsActive = dto.IsActive;
            turf.UpdatedAt = DateTime.UtcNow;

            await _dbContext.SaveChangesAsync();

            var updatedDto = await GetTurfByIdAsync(turf.Id);
            return ApiResponse<TurfDto>.SuccessResponse(updatedDto!, "Turf updated successfully.");
        }

        public async Task<ApiResponse<bool>> DeleteTurfAsync(int id)
        {
            var turf = await _dbContext.Turfs.FirstOrDefaultAsync(t => t.Id == id);
            if (turf == null)
            {
                return ApiResponse<bool>.FailureResponse($"Turf with ID {id} not found.");
            }

            // Soft delete to maintain relational integrity with historic bookings
            turf.IsActive = false;
            turf.UpdatedAt = DateTime.UtcNow;

            await _dbContext.SaveChangesAsync();

            return ApiResponse<bool>.SuccessResponse(true, $"Turf '{turf.Name}' (ID {id}) deactivated successfully.");
        }
    }
}
