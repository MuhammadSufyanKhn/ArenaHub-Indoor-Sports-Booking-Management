namespace ArenaHub.Domain.Entities
{
    public class TurfBlockedSlot
    {
        public int Id { get; set; }
        public int TurfId { get; set; }
        public DateTime StartDateTime { get; set; }
        public DateTime EndDateTime { get; set; }
        public string? Reason { get; set; }
        public string Status { get; set; } = "Active";
        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
        public string? CreatedBy { get; set; }
        public int? CreatedByAdminId { get; set; }

        // Navigation properties
        public Turf Turf { get; set; } = null!;
        public AdminUser? CreatedByAdmin { get; set; }
    }
}
