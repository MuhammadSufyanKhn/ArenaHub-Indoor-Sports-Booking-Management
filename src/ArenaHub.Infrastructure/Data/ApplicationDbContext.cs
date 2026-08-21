using ArenaHub.Domain.Entities;
using Microsoft.EntityFrameworkCore;

namespace ArenaHub.Infrastructure.Data
{
    public class ApplicationDbContext : DbContext
    {
        public ApplicationDbContext(DbContextOptions<ApplicationDbContext> options)
            : base(options)
        {
        }

        public DbSet<Sport> Sports => Set<Sport>();
        public DbSet<TurfType> TurfTypes => Set<TurfType>();
        public DbSet<Turf> Turfs => Set<Turf>();
        public DbSet<Customer> Customers => Set<Customer>();
        public DbSet<Team> Teams => Set<Team>();
        public DbSet<AdminUser> AdminUsers => Set<AdminUser>();
        public DbSet<Booking> Bookings => Set<Booking>();
        public DbSet<Payment> Payments => Set<Payment>();
        public DbSet<BlockedSlot> BlockedSlots => Set<BlockedSlot>();
        public DbSet<TurfBlockedSlot> TurfBlockedSlots => Set<TurfBlockedSlot>();
        public DbSet<TurfOperatingHour> TurfOperatingHours => Set<TurfOperatingHour>();
        public DbSet<Review> Reviews => Set<Review>();
        public DbSet<EmailLog> EmailLogs => Set<EmailLog>();
        public DbSet<Setting> Settings => Set<Setting>();

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            base.OnModelCreating(modelBuilder);

            // Sports Table Mapping
            modelBuilder.Entity<Sport>(entity =>
            {
                entity.ToTable("Sports");
                entity.HasKey(e => e.Id);
                entity.Property(e => e.Name).HasMaxLength(50).IsRequired();
                entity.Property(e => e.Description).HasMaxLength(500);
            });

            // TurfTypes Table Mapping
            modelBuilder.Entity<TurfType>(entity =>
            {
                entity.ToTable("TurfTypes");
                entity.HasKey(e => e.Id);
                entity.Property(e => e.Name).HasMaxLength(50).IsRequired();
                entity.Property(e => e.Description).HasMaxLength(500);
            });

            // Turfs Table Mapping
            modelBuilder.Entity<Turf>(entity =>
            {
                entity.ToTable("Turfs");
                entity.HasKey(e => e.Id);
                entity.Property(e => e.Name).HasMaxLength(100).IsRequired();
                entity.Property(e => e.Location).HasMaxLength(255).IsRequired();
                entity.Property(e => e.HourlyRate).HasPrecision(18, 2).IsRequired();
                entity.Property(e => e.ImageUrl).HasMaxLength(500);
                entity.Ignore(e => e.UpdatedAt); // Ignore to stay 100% compatible with Day 1 SQL schema

                entity.HasOne(e => e.Sport)
                      .WithMany(s => s.Turfs)
                      .HasForeignKey(e => e.SportId)
                      .OnDelete(DeleteBehavior.Restrict);

                entity.HasOne(e => e.TurfType)
                      .WithMany(tt => tt.Turfs)
                      .HasForeignKey(e => e.TurfTypeId)
                      .OnDelete(DeleteBehavior.Restrict);
            });

            // Customers Table Mapping
            modelBuilder.Entity<Customer>(entity =>
            {
                entity.ToTable("Customers");
                entity.HasKey(e => e.Id);
                entity.Property(e => e.FullName).HasMaxLength(100).IsRequired();
                entity.Property(e => e.Email).HasMaxLength(100).IsRequired();
                entity.Property(e => e.Phone).HasMaxLength(20).IsRequired();
            });

            // Teams Table Mapping
            modelBuilder.Entity<Team>(entity =>
            {
                entity.ToTable("Teams");
                entity.HasKey(e => e.Id);
                entity.Property(e => e.TeamName).HasMaxLength(100).IsRequired();
                entity.Property(e => e.CaptainName).HasMaxLength(100).IsRequired();
                entity.Property(e => e.ContactPhone).HasMaxLength(20).IsRequired();
            });

            // AdminUsers Table Mapping
            modelBuilder.Entity<AdminUser>(entity =>
            {
                entity.ToTable("AdminUsers");
                entity.HasKey(e => e.Id);
                entity.Property(e => e.Username).HasMaxLength(50).IsRequired();
                entity.Property(e => e.Email).HasMaxLength(100).IsRequired();
                entity.Property(e => e.PasswordHash).HasMaxLength(255).IsRequired();
                entity.Property(e => e.FullName).HasMaxLength(100).IsRequired();
                entity.Property(e => e.Role).HasMaxLength(30).IsRequired();
            });

            // Bookings Table Mapping
            modelBuilder.Entity<Booking>(entity =>
            {
                entity.ToTable("Bookings");
                entity.HasKey(e => e.Id);
                entity.Property(e => e.BookingReference).HasMaxLength(30).IsRequired();
                entity.Property(e => e.TotalAmount).HasPrecision(18, 2).IsRequired();
                entity.Property(e => e.AdvanceAmount).HasPrecision(18, 2).IsRequired();
                entity.Property(e => e.RemainingAmount).HasPrecision(18, 2).IsRequired();
                entity.Property(e => e.Status).HasMaxLength(30).IsRequired();
                entity.Ignore(e => e.UpdatedAt);

                entity.HasOne(e => e.Customer)
                      .WithMany(c => c.Bookings)
                      .HasForeignKey(e => e.CustomerId)
                      .OnDelete(DeleteBehavior.Restrict);

                entity.HasOne(e => e.Team)
                      .WithMany(t => t.Bookings)
                      .HasForeignKey(e => e.TeamId)
                      .OnDelete(DeleteBehavior.Restrict)
                      .IsRequired(false);

                entity.HasOne(e => e.Turf)
                      .WithMany(t => t.Bookings)
                      .HasForeignKey(e => e.TurfId)
                      .OnDelete(DeleteBehavior.Restrict);
            });

            // Payments Table Mapping
            modelBuilder.Entity<Payment>(entity =>
            {
                entity.ToTable("Payments");
                entity.HasKey(e => e.Id);
                entity.Property(e => e.PaymentMethod).HasMaxLength(50).IsRequired();
                entity.Property(e => e.TransactionId).HasMaxLength(100);
                entity.Property(e => e.ScreenshotPath).HasMaxLength(500);
                entity.Property(e => e.AmountPaid).HasPrecision(18, 2).IsRequired();
                entity.Property(e => e.Status).HasMaxLength(30).IsRequired();

                entity.HasOne(e => e.Booking)
                      .WithOne(b => b.Payment)
                      .HasForeignKey<Payment>(e => e.BookingId)
                      .OnDelete(DeleteBehavior.Cascade);

                entity.HasOne(e => e.VerifiedByAdmin)
                      .WithMany(a => a.VerifiedPayments)
                      .HasForeignKey(e => e.VerifiedByAdminId)
                      .OnDelete(DeleteBehavior.Restrict)
                      .IsRequired(false);
            });

            // BlockedSlots Table Mapping (Legacy)
            modelBuilder.Entity<BlockedSlot>(entity =>
            {
                entity.ToTable("BlockedSlots");
                entity.HasKey(e => e.Id);
                entity.Property(e => e.Reason).HasMaxLength(255);

                entity.HasOne(e => e.Turf)
                      .WithMany(t => t.BlockedSlots)
                      .HasForeignKey(e => e.TurfId)
                      .OnDelete(DeleteBehavior.Cascade);
            });

            // TurfBlockedSlots Table Mapping (Day 8 Real Availability)
            modelBuilder.Entity<TurfBlockedSlot>(entity =>
            {
                entity.ToTable("TurfBlockedSlots");
                entity.HasKey(e => e.Id);
                entity.Property(e => e.Reason).HasMaxLength(255);
                entity.Property(e => e.Status).HasMaxLength(30).IsRequired();
                entity.Property(e => e.CreatedBy).HasMaxLength(100);

                entity.HasOne(e => e.Turf)
                      .WithMany(t => t.TurfBlockedSlots)
                      .HasForeignKey(e => e.TurfId)
                      .OnDelete(DeleteBehavior.Cascade);

                entity.HasOne(e => e.CreatedByAdmin)
                      .WithMany(a => a.CreatedBlockedSlots)
                      .HasForeignKey(e => e.CreatedByAdminId)
                      .OnDelete(DeleteBehavior.SetNull)
                      .IsRequired(false);
            });

            // TurfOperatingHours Table Mapping
            modelBuilder.Entity<TurfOperatingHour>(entity =>
            {
                entity.ToTable("TurfOperatingHours");
                entity.HasKey(e => e.Id);
                entity.HasIndex(e => new { e.TurfId, e.DayOfWeek }).IsUnique();

                entity.HasOne(e => e.Turf)
                      .WithMany(t => t.TurfOperatingHours)
                      .HasForeignKey(e => e.TurfId)
                      .OnDelete(DeleteBehavior.Cascade);
            });

            // Reviews Table Mapping
            modelBuilder.Entity<Review>(entity =>
            {
                entity.ToTable("Reviews");
                entity.HasKey(e => e.Id);
                entity.Property(e => e.CustomerName).HasMaxLength(100).IsRequired();
                entity.Property(e => e.Comment).HasMaxLength(1000).IsRequired();
                entity.Property(e => e.SportName).HasMaxLength(50);
            });

            // EmailLogs Table Mapping
            modelBuilder.Entity<EmailLog>(entity =>
            {
                entity.ToTable("EmailLogs");
                entity.HasKey(e => e.Id);
                entity.Property(e => e.RecipientEmail).HasMaxLength(100).IsRequired();
                entity.Property(e => e.Subject).HasMaxLength(255).IsRequired();
                entity.Property(e => e.EmailType).HasMaxLength(50).IsRequired();
                entity.Property(e => e.BookingReference).HasMaxLength(30);
                entity.Property(e => e.Status).HasMaxLength(20).IsRequired();
            });

            // Settings Table Mapping
            modelBuilder.Entity<Setting>(entity =>
            {
                entity.ToTable("Settings");
                entity.HasKey(e => e.Id);
                entity.Property(e => e.SettingKey).HasMaxLength(50).IsRequired();
                entity.Property(e => e.Description).HasMaxLength(255);
            });
        }
    }
}
