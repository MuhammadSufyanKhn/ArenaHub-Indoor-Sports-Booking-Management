using ArenaHub.Domain.DTOs;

namespace ArenaHub.Service.Interfaces
{
    public interface ITurfService
    {
        Task<IEnumerable<TurfDto>> GetAllTurfsAsync(int? sportId = null, int? turfTypeId = null, bool activeOnly = true);
        Task<TurfDto?> GetTurfByIdAsync(int id);
        Task<ApiResponse<TurfDto>> CreateTurfAsync(CreateTurfDto dto);
        Task<ApiResponse<TurfDto>> UpdateTurfAsync(int id, UpdateTurfDto dto);
        Task<ApiResponse<bool>> DeleteTurfAsync(int id);
    }
}
