using ArenaHub.Domain.Common;
using ArenaHub.Domain.DTOs;
using ArenaHub.Infrastructure.Data;
using ArenaHub.Service.Interfaces;
using Microsoft.EntityFrameworkCore;

namespace ArenaHub.Service.Implementations
{
    public class AvailabilityService : IAvailabilityService
    {
        private readonly ApplicationDbContext _dbContext;

        public AvailabilityService(ApplicationDbContext dbContext)
        {
            _dbContext = dbContext;
        }

        public async Task<ApiResponse<AvailabilityResponseDto>> GetTurfAvailabilityAsync(int turfId, DateOnly date, int durationHours = 1)
        {
            var turf = await _dbContext.Turfs
                .AsNoTracking()
                .Include(t => t.TurfOperatingHours)
                .FirstOrDefaultAsync(t => t.Id == turfId);

            if (turf == null)
            {
                return ApiResponse<AvailabilityResponseDto>.FailureResponse($"Turf facility with ID {turfId} not found.");
            }

            if (!turf.IsActive)
            {
                return ApiResponse<AvailabilityResponseDto>.FailureResponse($"Turf facility '{turf.Name}' is currently inactive.");
            }

            if (durationHours <= 0) durationHours = 1;
            if (durationHours < turf.MinBookingHours) durationHours = turf.MinBookingHours;
            if (durationHours > turf.MaxBookingHours) durationHours = turf.MaxBookingHours;

            // Check day-specific operating hours
            var dayOfWeek = date.DayOfWeek;
            var daySchedule = turf.TurfOperatingHours.FirstOrDefault(oh => oh.DayOfWeek == dayOfWeek);

            var openingTime = daySchedule?.OpeningTime ?? turf.OpeningTime;
            var closingTime = daySchedule?.ClosingTime ?? turf.ClosingTime;
            var isClosedDay = daySchedule?.IsClosed ?? false;

            var timeSlots = new List<TimeSlotDto>();

            if (isClosedDay)
            {
                var responseClosed = new AvailabilityResponseDto
                {
                    TurfId = turf.Id,
                    TurfName = turf.Name,
                    Date = date,
                    SlotDurationMinutes = turf.SlotDurationMinutes,
                    OpeningTime = openingTime.ToString("HH:mm"),
                    ClosingTime = closingTime.ToString("HH:mm"),
                    TotalSlots = 0,
                    AvailableSlotsCount = 0,
                    TimeSlots = timeSlots
                };
                return ApiResponse<AvailabilityResponseDto>.SuccessResponse(responseClosed, $"Facility is closed on {dayOfWeek}s.");
            }

            // Fetch existing bookings for this turf and date
            var activeBookings = await _dbContext.Bookings
                .AsNoTracking()
                .Where(b => b.TurfId == turfId
                       && b.BookingDate == date
                       && b.Status != "Cancelled"
                       && b.Status != "Rejected")
                .ToListAsync();

            // Fetch active blocked slots for this turf intersecting the date
            var dayStartDateTime = date.ToDateTime(TimeOnly.MinValue);
            var dayEndDateTime = date.ToDateTime(TimeOnly.MaxValue);

            var activeBlockedSlots = await _dbContext.TurfBlockedSlots
                .AsNoTracking()
                .Where(bs => bs.TurfId == turfId
                       && bs.Status == "Active"
                       && bs.StartDateTime < dayEndDateTime
                       && bs.EndDateTime > dayStartDateTime)
                .ToListAsync();

            // Fetch legacy blocked slots
            var legacyBlockedSlots = await _dbContext.BlockedSlots
                .AsNoTracking()
                .Where(bs => bs.TurfId == turfId && bs.BlockedDate == date)
                .ToListAsync();

            // Generate candidate time slots
            var now = DateTime.Now;
            var slotStepMinutes = turf.SlotDurationMinutes > 0 ? turf.SlotDurationMinutes : 60;
            var currentTimeSlotStart = openingTime;

            while (currentTimeSlotStart < closingTime)
            {
                var currentTimeSlotEnd = currentTimeSlotStart.AddMinutes(slotStepMinutes * durationHours);
                
                // Do not exceed closing time
                if (currentTimeSlotEnd > closingTime && currentTimeSlotStart.AddMinutes(slotStepMinutes) > closingTime)
                {
                    break;
                }

                var slotStartDateTime = date.ToDateTime(currentTimeSlotStart);
                var slotEndDateTime = date.ToDateTime(currentTimeSlotEnd);

                var slotDto = new TimeSlotDto
                {
                    StartTime = currentTimeSlotStart.ToString("HH:mm"),
                    EndTime = currentTimeSlotEnd.ToString("HH:mm"),
                    TimeSlotDisplay = $"{currentTimeSlotStart:HH\\:mm} - {currentTimeSlotEnd:HH\\:mm}"
                };

                // 1. Check if past time slot
                if (slotStartDateTime < now)
                {
                    slotDto.Status = "Past";
                    slotDto.IsAvailable = false;
                    slotDto.Reason = "Time slot has passed";
                }
                else
                {
                    // 2. Check overlap with Existing Bookings
                    var overlappingBooking = activeBookings.FirstOrDefault(b =>
                    {
                        var bStart = date.ToDateTime(b.StartTime);
                        var bEnd = date.ToDateTime(b.EndTime);
                        return SlotOverlapDetector.HasOverlap(slotStartDateTime, slotEndDateTime, bStart, bEnd);
                    });

                    if (overlappingBooking != null)
                    {
                        slotDto.Status = "Booked";
                        slotDto.IsAvailable = false;
                        slotDto.Reason = $"Booked ({overlappingBooking.BookingReference})";
                    }
                    else
                    {
                        // 3. Check overlap with TurfBlockedSlots
                        var overlappingBlock = activeBlockedSlots.FirstOrDefault(bs =>
                            SlotOverlapDetector.HasOverlap(slotStartDateTime, slotEndDateTime, bs.StartDateTime, bs.EndDateTime));

                        if (overlappingBlock != null)
                        {
                            slotDto.Status = "Blocked";
                            slotDto.IsAvailable = false;
                            slotDto.Reason = !string.IsNullOrWhiteSpace(overlappingBlock.Reason)
                                ? overlappingBlock.Reason
                                : "Slot blocked for maintenance";
                        }
                        else
                        {
                            // 4. Check overlap with legacy BlockedSlots
                            var legacyBlock = legacyBlockedSlots.FirstOrDefault(lbs =>
                            {
                                var lStart = date.ToDateTime(lbs.StartTime);
                                var lEnd = date.ToDateTime(lbs.EndTime);
                                return SlotOverlapDetector.HasOverlap(slotStartDateTime, slotEndDateTime, lStart, lEnd);
                            });

                            if (legacyBlock != null)
                            {
                                slotDto.Status = "Blocked";
                                slotDto.IsAvailable = false;
                                slotDto.Reason = !string.IsNullOrWhiteSpace(legacyBlock.Reason)
                                    ? legacyBlock.Reason
                                    : "Slot blocked by management";
                            }
                            else
                            {
                                slotDto.Status = "Available";
                                slotDto.IsAvailable = true;
                                slotDto.Reason = null;
                            }
                        }
                    }
                }

                timeSlots.Add(slotDto);
                currentTimeSlotStart = currentTimeSlotStart.AddMinutes(slotStepMinutes);
            }

            var result = new AvailabilityResponseDto
            {
                TurfId = turf.Id,
                TurfName = turf.Name,
                Date = date,
                SlotDurationMinutes = turf.SlotDurationMinutes,
                OpeningTime = openingTime.ToString("HH:mm"),
                ClosingTime = closingTime.ToString("HH:mm"),
                TotalSlots = timeSlots.Count,
                AvailableSlotsCount = timeSlots.Count(s => s.IsAvailable),
                TimeSlots = timeSlots
            };

            return ApiResponse<AvailabilityResponseDto>.SuccessResponse(result, "Turf availability calculated successfully.");
        }
    }
}
