namespace ArenaHub.Domain.Entities
{
    public class Payment
    {
        public int Id { get; set; }
        public int BookingId { get; set; }
        public string PaymentMethod { get; set; } = string.Empty;
        public string? TransactionId { get; set; }
        public string? ScreenshotPath { get; set; }
        public decimal AmountPaid { get; set; }
        public string Status { get; set; } = "Pending";
        public DateTime? SubmittedAt { get; set; }
        public DateTime? VerifiedAt { get; set; }
        public int? VerifiedByAdminId { get; set; }
        public string? RejectionReason { get; set; }

        // Navigation properties
        public Booking Booking { get; set; } = null!;
        public AdminUser? VerifiedByAdmin { get; set; }
    }
}
