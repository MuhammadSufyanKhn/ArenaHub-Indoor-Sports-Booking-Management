namespace ArenaHub.Domain.DTOs
{
    public class TurfDto
    {
        public int Id { get; set; }
        public int SportId { get; set; }
        public string SportName { get; set; } = string.Empty;
        public int TurfTypeId { get; set; }
        public string TurfTypeName { get; set; } = string.Empty;
        public string Name { get; set; } = string.Empty;
        public string Location { get; set; } = string.Empty;
        public decimal HourlyRate { get; set; }
        public int Capacity { get; set; }
        public string? ImageUrl { get; set; }
        public string? Description { get; set; }
        public bool IsActive { get; set; }
        public DateTime CreatedAt { get; set; }
        public DateTime? UpdatedAt { get; set; }
    }

    public class CreateTurfDto
    {
        public int SportId { get; set; }
        public int TurfTypeId { get; set; }
        public string Name { get; set; } = string.Empty;
        public string Location { get; set; } = string.Empty;
        public decimal HourlyRate { get; set; }
        public int Capacity { get; set; } = 12;
        public string? ImageUrl { get; set; }
        public string? Description { get; set; }
        public bool IsActive { get; set; } = true;
    }

    public class UpdateTurfDto
    {
        public int SportId { get; set; }
        public int TurfTypeId { get; set; }
        public string Name { get; set; } = string.Empty;
        public string Location { get; set; } = string.Empty;
        public decimal HourlyRate { get; set; }
        public int Capacity { get; set; }
        public string? ImageUrl { get; set; }
        public string? Description { get; set; }
        public bool IsActive { get; set; }
    }
}
