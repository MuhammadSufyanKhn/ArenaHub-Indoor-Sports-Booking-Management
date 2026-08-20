namespace ArenaHub.Domain.Entities
{
    public class TurfType
    {
        public int Id { get; set; }
        public string Name { get; set; } = string.Empty;
        public string? Description { get; set; }
        public bool IsActive { get; set; } = true;
        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;

        // Navigation property
        public ICollection<Turf> Turfs { get; set; } = new List<Turf>();
    }
}
