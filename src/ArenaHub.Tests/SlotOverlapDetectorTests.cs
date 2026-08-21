using ArenaHub.Domain.Common;
using Xunit;

namespace ArenaHub.Tests
{
    public class SlotOverlapDetectorTests
    {
        [Fact]
        public void HasOverlap_ExactMatch_ReturnsTrue()
        {
            // Arrange
            var slotStart = new DateTime(2026, 8, 22, 10, 0, 0);
            var slotEnd = new DateTime(2026, 8, 22, 11, 0, 0);
            var bookingStart = new DateTime(2026, 8, 22, 10, 0, 0);
            var bookingEnd = new DateTime(2026, 8, 22, 11, 0, 0);

            // Act
            var result = SlotOverlapDetector.HasOverlap(slotStart, slotEnd, bookingStart, bookingEnd);

            // Assert
            Assert.True(result);
        }

        [Fact]
        public void HasOverlap_PartialStartOverlap_ReturnsTrue()
        {
            // Candidate slot starts before booking and ends inside booking
            var slotStart = new DateTime(2026, 8, 22, 9, 30, 0);
            var slotEnd = new DateTime(2026, 8, 22, 10, 30, 0);
            var bookingStart = new DateTime(2026, 8, 22, 10, 0, 0);
            var bookingEnd = new DateTime(2026, 8, 22, 11, 0, 0);

            var result = SlotOverlapDetector.HasOverlap(slotStart, slotEnd, bookingStart, bookingEnd);

            Assert.True(result);
        }

        [Fact]
        public void HasOverlap_PartialEndOverlap_ReturnsTrue()
        {
            // Candidate slot starts inside booking and ends after booking
            var slotStart = new DateTime(2026, 8, 22, 10, 30, 0);
            var slotEnd = new DateTime(2026, 8, 22, 11, 30, 0);
            var bookingStart = new DateTime(2026, 8, 22, 10, 0, 0);
            var bookingEnd = new DateTime(2026, 8, 22, 11, 0, 0);

            var result = SlotOverlapDetector.HasOverlap(slotStart, slotEnd, bookingStart, bookingEnd);

            Assert.True(result);
        }

        [Fact]
        public void HasOverlap_EnclosedInsideBooking_ReturnsTrue()
        {
            // Candidate slot is completely inside booking interval
            var slotStart = new DateTime(2026, 8, 22, 10, 15, 0);
            var slotEnd = new DateTime(2026, 8, 22, 10, 45, 0);
            var bookingStart = new DateTime(2026, 8, 22, 10, 0, 0);
            var bookingEnd = new DateTime(2026, 8, 22, 11, 0, 0);

            var result = SlotOverlapDetector.HasOverlap(slotStart, slotEnd, bookingStart, bookingEnd);

            Assert.True(result);
        }

        [Fact]
        public void HasOverlap_EnclosingBooking_ReturnsTrue()
        {
            // Candidate slot spans larger than booking interval
            var slotStart = new DateTime(2026, 8, 22, 9, 0, 0);
            var slotEnd = new DateTime(2026, 8, 22, 12, 0, 0);
            var bookingStart = new DateTime(2026, 8, 22, 10, 0, 0);
            var bookingEnd = new DateTime(2026, 8, 22, 11, 0, 0);

            var result = SlotOverlapDetector.HasOverlap(slotStart, slotEnd, bookingStart, bookingEnd);

            Assert.True(result);
        }

        [Fact]
        public void HasOverlap_AdjacentBefore_ReturnsFalse()
        {
            // Candidate slot ends exactly when booking starts (09:00 - 10:00 vs 10:00 - 11:00)
            var slotStart = new DateTime(2026, 8, 22, 9, 0, 0);
            var slotEnd = new DateTime(2026, 8, 22, 10, 0, 0);
            var bookingStart = new DateTime(2026, 8, 22, 10, 0, 0);
            var bookingEnd = new DateTime(2026, 8, 22, 11, 0, 0);

            var result = SlotOverlapDetector.HasOverlap(slotStart, slotEnd, bookingStart, bookingEnd);

            Assert.False(result);
        }

        [Fact]
        public void HasOverlap_AdjacentAfter_ReturnsFalse()
        {
            // Candidate slot starts exactly when booking ends (11:00 - 12:00 vs 10:00 - 11:00)
            var slotStart = new DateTime(2026, 8, 22, 11, 0, 0);
            var slotEnd = new DateTime(2026, 8, 22, 12, 0, 0);
            var bookingStart = new DateTime(2026, 8, 22, 10, 0, 0);
            var bookingEnd = new DateTime(2026, 8, 22, 11, 0, 0);

            var result = SlotOverlapDetector.HasOverlap(slotStart, slotEnd, bookingStart, bookingEnd);

            Assert.False(result);
        }

        [Fact]
        public void HasOverlap_CompletelyNonOverlapping_ReturnsFalse()
        {
            // Slot is hours before booking
            var slotStart = new DateTime(2026, 8, 22, 6, 0, 0);
            var slotEnd = new DateTime(2026, 8, 22, 7, 0, 0);
            var bookingStart = new DateTime(2026, 8, 22, 14, 0, 0);
            var bookingEnd = new DateTime(2026, 8, 22, 16, 0, 0);

            var result = SlotOverlapDetector.HasOverlap(slotStart, slotEnd, bookingStart, bookingEnd);

            Assert.False(result);
        }
    }
}
