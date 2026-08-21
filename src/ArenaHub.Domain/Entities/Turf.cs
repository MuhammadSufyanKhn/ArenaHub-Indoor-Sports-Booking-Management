namespace ArenaHub.Domain.Entities
{
    public class Turf
    {
        public int Id { get; set; }
        public int SportId { get; set; }
        public int TurfTypeId { get; set; }
        public string Name { get; set; } = string.Empty;
        public string Location { get; set; } = string.Empty;
        public decimal HourlyRate { get; set; }
        public int Capacity { get; set; } = 12;
        public string? ImageUrl { get; set; }
        public string? Description { get; set; }
        public bool IsActive { get; set; } = true;
        public TimeOnly OpeningTime { get; set; } = new TimeOnly(6, 0);
        public TimeOnly ClosingTime { get; set; } = new TimeOnly(23, 59);
        public int SlotDurationMinutes { get; set; } = 60;
        public int MinBookingHours { get; set; } = 1;
        public int MaxBookingHours { get; set; } = 4;
        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
        public DateTime? UpdatedAt { get; set; }

        // Navigation properties
        public Sport Sport { get; set; } = null!;
        public TurfType TurfType { get; set; } = null!;
        public ICollection<Booking> Bookings { get; set; } = new List<Booking>();
        public ICollection<BlockedSlot> BlockedSlots { get; set; } = new List<BlockedSlot>();
        public ICollection<TurfBlockedSlot> TurfBlockedSlots { get; set; } = new List<TurfBlockedSlot>();
        public ICollection<TurfOperatingHour> TurfOperatingHours { get; set; } = new List<TurfOperatingHour>();
    }
}
