namespace ArenaHub.Domain.Entities
{
    public class BlockedSlot
    {
        public int Id { get; set; }
        public int TurfId { get; set; }
        public DateOnly BlockedDate { get; set; }
        public TimeOnly StartTime { get; set; }
        public TimeOnly EndTime { get; set; }
        public string? Reason { get; set; }
        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;

        // Navigation property
        public Turf Turf { get; set; } = null!;
    }
}
