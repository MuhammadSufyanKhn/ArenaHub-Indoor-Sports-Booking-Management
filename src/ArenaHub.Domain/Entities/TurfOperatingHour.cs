namespace ArenaHub.Domain.Entities
{
    public class TurfOperatingHour
    {
        public int Id { get; set; }
        public int TurfId { get; set; }
        public DayOfWeek DayOfWeek { get; set; }
        public TimeOnly OpeningTime { get; set; } = new TimeOnly(6, 0);
        public TimeOnly ClosingTime { get; set; } = new TimeOnly(23, 59);
        public bool IsClosed { get; set; } = false;
        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;

        // Navigation property
        public Turf Turf { get; set; } = null!;
    }
}
