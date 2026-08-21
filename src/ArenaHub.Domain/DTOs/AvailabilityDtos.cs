namespace ArenaHub.Domain.DTOs
{
    public class AvailabilityResponseDto
    {
        public int TurfId { get; set; }
        public string TurfName { get; set; } = string.Empty;
        public DateOnly Date { get; set; }
        public int SlotDurationMinutes { get; set; }
        public string OpeningTime { get; set; } = string.Empty;
        public string ClosingTime { get; set; } = string.Empty;
        public int TotalSlots { get; set; }
        public int AvailableSlotsCount { get; set; }
        public List<TimeSlotDto> TimeSlots { get; set; } = new List<TimeSlotDto>();
    }

    public class TimeSlotDto
    {
        public string StartTime { get; set; } = string.Empty;
        public string EndTime { get; set; } = string.Empty;
        public string TimeSlotDisplay { get; set; } = string.Empty;
        public string Status { get; set; } = "Available"; // Available, Booked, Blocked, Past
        public bool IsAvailable { get; set; } = true;
        public string? Reason { get; set; }
    }
}
