using ArenaHub.Domain.DTOs;

namespace ArenaHub.Service.Interfaces
{
    public interface IAvailabilityService
    {
        Task<ApiResponse<AvailabilityResponseDto>> GetTurfAvailabilityAsync(int turfId, DateOnly date, int durationHours = 1);
    }
}
