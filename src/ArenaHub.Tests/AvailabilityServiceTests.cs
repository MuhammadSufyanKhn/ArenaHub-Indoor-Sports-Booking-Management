using ArenaHub.Domain.Entities;
using ArenaHub.Infrastructure.Data;
using ArenaHub.Service.Implementations;
using Microsoft.EntityFrameworkCore;
using Xunit;

namespace ArenaHub.Tests
{
    public class AvailabilityServiceTests
    {
        private ApplicationDbContext GetDbContext(string dbName)
        {
            var options = new DbContextOptionsBuilder<ApplicationDbContext>()
                .UseInMemoryDatabase(databaseName: dbName)
                .Options;

            return new ApplicationDbContext(options);
        }

        [Fact]
        public async Task GetTurfAvailabilityAsync_ValidTurfWithBookingsAndBlocks_CalculatesCorrectStatuses()
        {
            // Arrange
            using var dbContext = GetDbContext(nameof(GetTurfAvailabilityAsync_ValidTurfWithBookingsAndBlocks_CalculatesCorrectStatuses));

            var sport = new Sport { Name = "Cricket", Description = "Indoor Cricket" };
            var turfType = new TurfType { Name = "Box Cricket Pitch" };
            dbContext.Sports.Add(sport);
            dbContext.TurfTypes.Add(turfType);
            await dbContext.SaveChangesAsync();

            var turf = new Turf
            {
                SportId = sport.Id,
                TurfTypeId = turfType.Id,
                Name = "Test Arena Alpha",
                Location = "Zone 1",
                HourlyRate = 1500,
                Capacity = 12,
                IsActive = true,
                OpeningTime = new TimeOnly(9, 0),
                ClosingTime = new TimeOnly(13, 0),
                SlotDurationMinutes = 60
            };
            dbContext.Turfs.Add(turf);

            var customer = new Customer
            {
                FullName = "Player One",
                Email = "player@test.com",
                Phone = "030011122233"
            };
            dbContext.Customers.Add(customer);
            await dbContext.SaveChangesAsync();

            var testDate = new DateOnly(2026, 8, 25);

            // Add existing booking for 10:00 - 11:00
            var booking = new Booking
            {
                BookingReference = "REF-1001",
                CustomerId = customer.Id,
                TurfId = turf.Id,
                BookingDate = testDate,
                StartTime = new TimeOnly(10, 0),
                EndTime = new TimeOnly(11, 0),
                DurationHours = 1,
                TotalAmount = 1500,
                AdvanceAmount = 750,
                RemainingAmount = 750,
                Status = "Confirmed"
            };
            dbContext.Bookings.Add(booking);

            // Add TurfBlockedSlot for 12:00 - 13:00
            var blockedSlot = new TurfBlockedSlot
            {
                TurfId = turf.Id,
                StartDateTime = testDate.ToDateTime(new TimeOnly(12, 0)),
                EndDateTime = testDate.ToDateTime(new TimeOnly(13, 0)),
                Reason = "Pitch Net Maintenance",
                Status = "Active"
            };
            dbContext.TurfBlockedSlots.Add(blockedSlot);
            await dbContext.SaveChangesAsync();

            var service = new AvailabilityService(dbContext);

            // Act
            var response = await service.GetTurfAvailabilityAsync(turf.Id, testDate, durationHours: 1);

            // Assert
            Assert.True(response.Success);
            Assert.NotNull(response.Data);

            var data = response.Data;
            Assert.Equal(turf.Id, data.TurfId);
            Assert.Equal(4, data.TotalSlots); // 09:00-10:00, 10:00-11:00, 11:00-12:00, 12:00-13:00
            Assert.Equal(2, data.AvailableSlotsCount); // 09:00-10:00 and 11:00-12:00

            // 09:00 - 10:00 => Available
            var slot1 = data.TimeSlots.FirstOrDefault(s => s.StartTime == "09:00");
            Assert.NotNull(slot1);
            Assert.Equal("Available", slot1.Status);
            Assert.True(slot1.IsAvailable);

            // 10:00 - 11:00 => Booked
            var slot2 = data.TimeSlots.FirstOrDefault(s => s.StartTime == "10:00");
            Assert.NotNull(slot2);
            Assert.Equal("Booked", slot2.Status);
            Assert.False(slot2.IsAvailable);
            Assert.Contains("REF-1001", slot2.Reason);

            // 11:00 - 12:00 => Available
            var slot3 = data.TimeSlots.FirstOrDefault(s => s.StartTime == "11:00");
            Assert.NotNull(slot3);
            Assert.Equal("Available", slot3.Status);
            Assert.True(slot3.IsAvailable);

            // 12:00 - 13:00 => Blocked
            var slot4 = data.TimeSlots.FirstOrDefault(s => s.StartTime == "12:00");
            Assert.NotNull(slot4);
            Assert.Equal("Blocked", slot4.Status);
            Assert.False(slot4.IsAvailable);
            Assert.Equal("Pitch Net Maintenance", slot4.Reason);
        }

        [Fact]
        public async Task GetTurfAvailabilityAsync_InvalidTurfId_ReturnsFailureResponse()
        {
            // Arrange
            using var dbContext = GetDbContext(nameof(GetTurfAvailabilityAsync_InvalidTurfId_ReturnsFailureResponse));
            var service = new AvailabilityService(dbContext);

            // Act
            var response = await service.GetTurfAvailabilityAsync(9999, new DateOnly(2026, 8, 25));

            // Assert
            Assert.False(response.Success);
            Assert.Contains("not found", response.Message);
        }
    }
}
