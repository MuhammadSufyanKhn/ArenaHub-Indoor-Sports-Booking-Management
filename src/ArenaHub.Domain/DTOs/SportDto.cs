namespace ArenaHub.Domain.DTOs
{
    public class SportDto
    {
        public int Id { get; set; }
        public string Name { get; set; } = string.Empty;
        public string? Description { get; set; }
        public bool IsActive { get; set; }
        public int TurfsCount { get; set; }
    }
}
