namespace ArenaHub.Domain.Entities
{
    public class AdminUser
    {
        public int Id { get; set; }
        public string Username { get; set; } = string.Empty;
        public string Email { get; set; } = string.Empty;
        public string PasswordHash { get; set; } = string.Empty;
        public string FullName { get; set; } = string.Empty;
        public string Role { get; set; } = "Admin";
        public bool IsActive { get; set; } = true;
        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;

        // Navigation properties
        public ICollection<Payment> VerifiedPayments { get; set; } = new List<Payment>();
        public ICollection<TurfBlockedSlot> CreatedBlockedSlots { get; set; } = new List<TurfBlockedSlot>();
    }
}
