using ArenaHub.Domain.DTOs;
using ArenaHub.Infrastructure.Data;
using ArenaHub.Service.Interfaces;
using Microsoft.EntityFrameworkCore;

namespace ArenaHub.Service.Implementations
{
    public class SportService : ISportService
    {
        private readonly ApplicationDbContext _dbContext;

        public SportService(ApplicationDbContext dbContext)
        {
            _dbContext = dbContext;
        }

        public async Task<IEnumerable<SportDto>> GetAllSportsAsync(bool activeOnly = true)
        {
            var query = _dbContext.Sports.AsNoTracking();

            if (activeOnly)
            {
                query = query.Where(s => s.IsActive);
            }

            return await query
                .Select(s => new SportDto
                {
                    Id = s.Id,
                    Name = s.Name,
                    Description = s.Description,
                    IsActive = s.IsActive,
                    TurfsCount = s.Turfs.Count(t => t.IsActive)
                })
                .ToListAsync();
        }

        public async Task<SportDto?> GetSportByIdAsync(int id)
        {
            var sport = await _dbContext.Sports
                .AsNoTracking()
                .Where(s => s.Id == id)
                .Select(s => new SportDto
                {
                    Id = s.Id,
                    Name = s.Name,
                    Description = s.Description,
                    IsActive = s.IsActive,
                    TurfsCount = s.Turfs.Count(t => t.IsActive)
                })
                .FirstOrDefaultAsync();

            return sport;
        }
    }
}
