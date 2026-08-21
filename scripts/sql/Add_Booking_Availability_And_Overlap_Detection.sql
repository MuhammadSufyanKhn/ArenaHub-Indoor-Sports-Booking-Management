-- ============================================================================
-- ArenaHub - Day 8 Database Update Script
-- Database Design for Real Booking Availability & Overlap Detection
-- ============================================================================

USE ArenaHubDb;
GO

-- 1. Add Operating Hours & Slot Configuration Columns to Turfs Table
IF NOT EXISTS (SELECT * FROM sys.columns WHERE object_id = OBJECT_ID(N'[dbo].[Turfs]') AND name = 'OpeningTime')
BEGIN
    ALTER TABLE [dbo].[Turfs] ADD [OpeningTime] TIME(0) NOT NULL CONSTRAINT [DF_Turfs_OpeningTime] DEFAULT ('06:00:00');
END
GO

IF NOT EXISTS (SELECT * FROM sys.columns WHERE object_id = OBJECT_ID(N'[dbo].[Turfs]') AND name = 'ClosingTime')
BEGIN
    ALTER TABLE [dbo].[Turfs] ADD [ClosingTime] TIME(0) NOT NULL CONSTRAINT [DF_Turfs_ClosingTime] DEFAULT ('23:59:00');
END
GO

IF NOT EXISTS (SELECT * FROM sys.columns WHERE object_id = OBJECT_ID(N'[dbo].[Turfs]') AND name = 'SlotDurationMinutes')
BEGIN
    ALTER TABLE [dbo].[Turfs] ADD [SlotDurationMinutes] INT NOT NULL CONSTRAINT [DF_Turfs_SlotDurationMinutes] DEFAULT (60);
END
GO

IF NOT EXISTS (SELECT * FROM sys.columns WHERE object_id = OBJECT_ID(N'[dbo].[Turfs]') AND name = 'MinBookingHours')
BEGIN
    ALTER TABLE [dbo].[Turfs] ADD [MinBookingHours] INT NOT NULL CONSTRAINT [DF_Turfs_MinBookingHours] DEFAULT (1);
END
GO

IF NOT EXISTS (SELECT * FROM sys.columns WHERE object_id = OBJECT_ID(N'[dbo].[Turfs]') AND name = 'MaxBookingHours')
BEGIN
    ALTER TABLE [dbo].[Turfs] ADD [MaxBookingHours] INT NOT NULL CONSTRAINT [DF_Turfs_MaxBookingHours] DEFAULT (4);
END
GO

-- 2. Create TurfBlockedSlots Table (Real Booking Availability & Maintenance Blocking)
IF NOT EXISTS (SELECT * FROM sys.objects WHERE object_id = OBJECT_ID(N'[dbo].[TurfBlockedSlots]') AND type in (N'U'))
BEGIN
    CREATE TABLE [dbo].[TurfBlockedSlots] (
        [Id] INT IDENTITY(1,1) NOT NULL,
        [TurfId] INT NOT NULL,
        [StartDateTime] DATETIME2 NOT NULL,
        [EndDateTime] DATETIME2 NOT NULL,
        [Reason] NVARCHAR(255) NULL,
        [Status] NVARCHAR(30) NOT NULL CONSTRAINT [DF_TurfBlockedSlots_Status] DEFAULT ('Active'),
        [CreatedAt] DATETIME2 NOT NULL CONSTRAINT [DF_TurfBlockedSlots_CreatedAt] DEFAULT (SYSUTCDATETIME()),
        [CreatedBy] NVARCHAR(100) NULL,
        [CreatedByAdminId] INT NULL,
        CONSTRAINT [PK_TurfBlockedSlots] PRIMARY KEY CLUSTERED ([Id] ASC),
        CONSTRAINT [FK_TurfBlockedSlots_Turfs] FOREIGN KEY ([TurfId]) REFERENCES [dbo].[Turfs] ([Id]) ON DELETE CASCADE,
        CONSTRAINT [FK_TurfBlockedSlots_AdminUsers] FOREIGN KEY ([CreatedByAdminId]) REFERENCES [dbo].[AdminUsers] ([Id])
    );

    CREATE NONCLUSTERED INDEX [IX_TurfBlockedSlots_Turf_Overlap] ON [dbo].[TurfBlockedSlots]
    ([TurfId] ASC, [Status] ASC, [StartDateTime] ASC, [EndDateTime] ASC)
    INCLUDE ([Reason], [CreatedBy]);
END
GO

-- 3. Create TurfOperatingHours Table (Day of Week Specific Operating Hours)
IF NOT EXISTS (SELECT * FROM sys.objects WHERE object_id = OBJECT_ID(N'[dbo].[TurfOperatingHours]') AND type in (N'U'))
BEGIN
    CREATE TABLE [dbo].[TurfOperatingHours] (
        [Id] INT IDENTITY(1,1) NOT NULL,
        [TurfId] INT NOT NULL,
        [DayOfWeek] INT NOT NULL, -- 0=Sunday, 1=Monday, ..., 6=Saturday
        [OpeningTime] TIME(0) NOT NULL CONSTRAINT [DF_TurfOperatingHours_OpeningTime] DEFAULT ('06:00:00'),
        [ClosingTime] TIME(0) NOT NULL CONSTRAINT [DF_TurfOperatingHours_ClosingTime] DEFAULT ('23:59:00'),
        [IsClosed] BIT NOT NULL CONSTRAINT [DF_TurfOperatingHours_IsClosed] DEFAULT (0),
        [CreatedAt] DATETIME2 NOT NULL CONSTRAINT [DF_TurfOperatingHours_CreatedAt] DEFAULT (SYSUTCDATETIME()),
        CONSTRAINT [PK_TurfOperatingHours] PRIMARY KEY CLUSTERED ([Id] ASC),
        CONSTRAINT [UX_TurfOperatingHours_Turf_Day] UNIQUE ([TurfId], [DayOfWeek]),
        CONSTRAINT [FK_TurfOperatingHours_Turfs] FOREIGN KEY ([TurfId]) REFERENCES [dbo].[Turfs] ([Id]) ON DELETE CASCADE
    );
END
GO

-- 4. Create Overlap Detection Index on Bookings
IF NOT EXISTS (SELECT * FROM sys.indexes WHERE name = N'IX_Bookings_Availability_Overlap' AND object_id = OBJECT_ID(N'[dbo].[Bookings]'))
BEGIN
    CREATE NONCLUSTERED INDEX [IX_Bookings_Availability_Overlap] ON [dbo].[Bookings]
    ([TurfId] ASC, [Status] ASC, [BookingDate] ASC, [StartTime] ASC, [EndTime] ASC)
    INCLUDE ([BookingReference], [CustomerId]);
END
GO
