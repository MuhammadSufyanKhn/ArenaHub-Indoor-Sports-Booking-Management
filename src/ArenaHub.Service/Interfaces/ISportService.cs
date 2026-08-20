using ArenaHub.Domain.DTOs;

namespace ArenaHub.Service.Interfaces
{
    public interface ISportService
    {
        Task<IEnumerable<SportDto>> GetAllSportsAsync(bool activeOnly = true);
        Task<SportDto?> GetSportByIdAsync(int id);
    }
}
