CREATE DATABASE ArenaHubDb;
USE ArenaHubDb;

IF NOT EXISTS (SELECT * FROM sys.objects WHERE object_id = OBJECT_ID(N'[dbo].[Sports]') AND type in (N'U'))
BEGIN
    CREATE TABLE [dbo].[Sports] (
        [Id] INT IDENTITY(1,1) NOT NULL,
        [Name] NVARCHAR(50) NOT NULL,
        [Description] NVARCHAR(500) NULL,
        [IsActive] BIT NOT NULL CONSTRAINT [DF_Sports_IsActive] DEFAULT (1),
        [CreatedAt] DATETIME2 NOT NULL CONSTRAINT [DF_Sports_CreatedAt] DEFAULT (SYSUTCDATETIME()),
        CONSTRAINT [PK_Sports] PRIMARY KEY CLUSTERED ([Id] ASC)
    );
END
GO


IF NOT EXISTS (SELECT * FROM sys.objects WHERE object_id = OBJECT_ID(N'[dbo].[Turfs]') AND type in (N'U'))
BEGIN
    CREATE TABLE [dbo].[Turfs] (
        [Id] INT IDENTITY(1,1) NOT NULL,
        [SportId] INT NOT NULL,
        [Name] NVARCHAR(100) NOT NULL,
        [Location] NVARCHAR(255) NOT NULL,
        [HourlyRate] DECIMAL(18,2) NOT NULL,
        [Capacity] INT NOT NULL DEFAULT (12),
        [ImageUrl] NVARCHAR(500) NULL,
        [Description] NVARCHAR(MAX) NULL,
        [IsActive] BIT NOT NULL CONSTRAINT [DF_Turfs_IsActive] DEFAULT (1),
        [CreatedAt] DATETIME2 NOT NULL CONSTRAINT [DF_Turfs_CreatedAt] DEFAULT (SYSUTCDATETIME()),
        CONSTRAINT [PK_Turfs] PRIMARY KEY CLUSTERED ([Id] ASC),
        CONSTRAINT [FK_Turfs_Sports] FOREIGN KEY ([SportId]) REFERENCES [dbo].[Sports] ([Id]) ON DELETE CASCADE
    );
END
GO
-- 3. Customers Table
IF NOT EXISTS (SELECT * FROM sys.objects WHERE object_id = OBJECT_ID(N'[dbo].[Customers]') AND type in (N'U'))
BEGIN
    CREATE TABLE [dbo].[Customers] (
        [Id] INT IDENTITY(1,1) NOT NULL,
        [FullName] NVARCHAR(100) NOT NULL,
        [Email] NVARCHAR(100) NOT NULL,
        [Phone] NVARCHAR(20) NOT NULL,
        [CreatedAt] DATETIME2 NOT NULL CONSTRAINT [DF_Customers_CreatedAt] DEFAULT (SYSUTCDATETIME()),
        CONSTRAINT [PK_Customers] PRIMARY KEY CLUSTERED ([Id] ASC)
    );
END
GO
-- 4. Teams Table
IF NOT EXISTS (SELECT * FROM sys.objects WHERE object_id = OBJECT_ID(N'[dbo].[Teams]') AND type in (N'U'))
BEGIN
    CREATE TABLE [dbo].[Teams] (
        [Id] INT IDENTITY(1,1) NOT NULL,
        [TeamName] NVARCHAR(100) NOT NULL,
        [CaptainName] NVARCHAR(100) NOT NULL,
        [ContactPhone] NVARCHAR(20) NOT NULL,
        [CreatedAt] DATETIME2 NOT NULL CONSTRAINT [DF_Teams_CreatedAt] DEFAULT (SYSUTCDATETIME()),
        CONSTRAINT [PK_Teams] PRIMARY KEY CLUSTERED ([Id] ASC)
    );
END
GO
-- 5. AdminUsers Table
IF NOT EXISTS (SELECT * FROM sys.objects WHERE object_id = OBJECT_ID(N'[dbo].[AdminUsers]') AND type in (N'U'))
BEGIN
    CREATE TABLE [dbo].[AdminUsers] (
        [Id] INT IDENTITY(1,1) NOT NULL,
        [Username] NVARCHAR(50) NOT NULL,
        [Email] NVARCHAR(100) NOT NULL,
        [PasswordHash] NVARCHAR(255) NOT NULL,
        [FullName] NVARCHAR(100) NOT NULL,
        [Role] NVARCHAR(30) NOT NULL CONSTRAINT [DF_AdminUsers_Role] DEFAULT ('Admin'),
        [IsActive] BIT NOT NULL CONSTRAINT [DF_AdminUsers_IsActive] DEFAULT (1),
        [CreatedAt] DATETIME2 NOT NULL CONSTRAINT [DF_AdminUsers_CreatedAt] DEFAULT (SYSUTCDATETIME()),
        CONSTRAINT [PK_AdminUsers] PRIMARY KEY CLUSTERED ([Id] ASC),
        CONSTRAINT [UX_AdminUsers_Username] UNIQUE ([Username]),
        CONSTRAINT [UX_AdminUsers_Email] UNIQUE ([Email])
    );
END
GO
-- 6. Bookings Table
IF NOT EXISTS (SELECT * FROM sys.objects WHERE object_id = OBJECT_ID(N'[dbo].[Bookings]') AND type in (N'U'))
BEGIN
    CREATE TABLE [dbo].[Bookings] (
        [Id] INT IDENTITY(1,1) NOT NULL,
        [BookingReference] NVARCHAR(30) NOT NULL,
        [CustomerId] INT NOT NULL,
        [TeamId] INT NULL,
        [TurfId] INT NOT NULL,
        [BookingDate] DATE NOT NULL,
        [StartTime] TIME(0) NOT NULL,
        [EndTime] TIME(0) NOT NULL,
        [DurationHours] INT NOT NULL,
        [TotalAmount] DECIMAL(18,2) NOT NULL,
        [AdvanceAmount] DECIMAL(18,2) NOT NULL,
        [RemainingAmount] DECIMAL(18,2) NOT NULL,
        [Status] NVARCHAR(30) NOT NULL CONSTRAINT [DF_Bookings_Status] DEFAULT ('Pending'),
        [CreatedAt] DATETIME2 NOT NULL CONSTRAINT [DF_Bookings_CreatedAt] DEFAULT (SYSUTCDATETIME()),
        [UpdatedAt] DATETIME2 NULL,
        CONSTRAINT [PK_Bookings] PRIMARY KEY CLUSTERED ([Id] ASC),
        CONSTRAINT [UX_Bookings_BookingReference] UNIQUE ([BookingReference]),
        CONSTRAINT [FK_Bookings_Customers] FOREIGN KEY ([CustomerId]) REFERENCES [dbo].[Customers] ([Id]),
        CONSTRAINT [FK_Bookings_Teams] FOREIGN KEY ([TeamId]) REFERENCES [dbo].[Teams] ([Id]),
        CONSTRAINT [FK_Bookings_Turfs] FOREIGN KEY ([TurfId]) REFERENCES [dbo].[Turfs] ([Id])
    );
    CREATE NONCLUSTERED INDEX [IX_Bookings_Turf_Date_Time] ON [dbo].[Bookings]
    ([TurfId] ASC, [BookingDate] ASC, [Status] ASC)
    INCLUDE ([StartTime], [EndTime]);
END
GO
-- 7. Payments Table
IF NOT EXISTS (SELECT * FROM sys.objects WHERE object_id = OBJECT_ID(N'[dbo].[Payments]') AND type in (N'U'))
BEGIN
    CREATE TABLE [dbo].[Payments] (
        [Id] INT IDENTITY(1,1) NOT NULL,
        [BookingId] INT NOT NULL,
        [PaymentMethod] NVARCHAR(50) NOT NULL,
        [TransactionId] NVARCHAR(100) NULL,
        [ScreenshotPath] NVARCHAR(500) NULL,
        [AmountPaid] DECIMAL(18,2) NOT NULL,
        [Status] NVARCHAR(30) NOT NULL CONSTRAINT [DF_Payments_Status] DEFAULT ('Pending'),
        [SubmittedAt] DATETIME2 NULL,
        [VerifiedAt] DATETIME2 NULL,
        [VerifiedByAdminId] INT NULL,
        [RejectionReason] NVARCHAR(500) NULL,
        CONSTRAINT [PK_Payments] PRIMARY KEY CLUSTERED ([Id] ASC),
        CONSTRAINT [FK_Payments_Bookings] FOREIGN KEY ([BookingId]) REFERENCES [dbo].[Bookings] ([Id]) ON DELETE CASCADE,
        CONSTRAINT [FK_Payments_AdminUsers] FOREIGN KEY ([VerifiedByAdminId]) REFERENCES [dbo].[AdminUsers] ([Id])
    );
END
GO
-- 8. BlockedSlots Table
IF NOT EXISTS (SELECT * FROM sys.objects WHERE object_id = OBJECT_ID(N'[dbo].[BlockedSlots]') AND type in (N'U'))
BEGIN
    CREATE TABLE [dbo].[BlockedSlots] (
        [Id] INT IDENTITY(1,1) NOT NULL,
        [TurfId] INT NOT NULL,
        [BlockedDate] DATE NOT NULL,
        [StartTime] TIME(0) NOT NULL,
        [EndTime] TIME(0) NOT NULL,
        [Reason] NVARCHAR(255) NULL,
        [CreatedAt] DATETIME2 NOT NULL CONSTRAINT [DF_BlockedSlots_CreatedAt] DEFAULT (SYSUTCDATETIME()),
        CONSTRAINT [PK_BlockedSlots] PRIMARY KEY CLUSTERED ([Id] ASC),
        CONSTRAINT [FK_BlockedSlots_Turfs] FOREIGN KEY ([TurfId]) REFERENCES [dbo].[Turfs] ([Id]) ON DELETE CASCADE
    );
END
GO
-- 9. Reviews Table
IF NOT EXISTS (SELECT * FROM sys.objects WHERE object_id = OBJECT_ID(N'[dbo].[Reviews]') AND type in (N'U'))
BEGIN
    CREATE TABLE [dbo].[Reviews] (
        [Id] INT IDENTITY(1,1) NOT NULL,
        [CustomerName] NVARCHAR(100) NOT NULL,
        [Rating] INT NOT NULL CONSTRAINT [CK_Reviews_Rating] CHECK ([Rating] >= 1 AND [Rating] <= 5),
        [Comment] NVARCHAR(1000) NOT NULL,
        [SportName] NVARCHAR(50) NULL,
        [IsApproved] BIT NOT NULL CONSTRAINT [DF_Reviews_IsApproved] DEFAULT (0),
        [CreatedAt] DATETIME2 NOT NULL CONSTRAINT [DF_BlockedSlots_ReviewCreatedAt] DEFAULT (SYSUTCDATETIME()),
        CONSTRAINT [PK_Reviews] PRIMARY KEY CLUSTERED ([Id] ASC)
    );
END
GO
-- 10. EmailLogs Table
IF NOT EXISTS (SELECT * FROM sys.objects WHERE object_id = OBJECT_ID(N'[dbo].[EmailLogs]') AND type in (N'U'))
BEGIN
    CREATE TABLE [dbo].[EmailLogs] (
        [Id] INT IDENTITY(1,1) NOT NULL,
        [RecipientEmail] NVARCHAR(100) NOT NULL,
        [Subject] NVARCHAR(255) NOT NULL,
        [EmailType] NVARCHAR(50) NOT NULL,
        [BookingReference] NVARCHAR(30) NULL,
        [Status] NVARCHAR(20) NOT NULL,
        [ErrorMessage] NVARCHAR(MAX) NULL,
        [SentAt] DATETIME2 NOT NULL CONSTRAINT [DF_EmailLogs_SentAt] DEFAULT (SYSUTCDATETIME()),
        CONSTRAINT [PK_EmailLogs] PRIMARY KEY CLUSTERED ([Id] ASC)
    );
END
GO
-- 11. Settings Table
IF NOT EXISTS (SELECT * FROM sys.objects WHERE object_id = OBJECT_ID(N'[dbo].[Settings]') AND type in (N'U'))
BEGIN
    CREATE TABLE [dbo].[Settings] (
        [Id] INT IDENTITY(1,1) NOT NULL,
        [SettingKey] NVARCHAR(50) NOT NULL,
        [SettingValue] NVARCHAR(MAX) NOT NULL,
        [Description] NVARCHAR(255) NULL,
        [UpdatedAt] DATETIME2 NOT NULL CONSTRAINT [DF_Settings_UpdatedAt] DEFAULT (SYSUTCDATETIME()),
        CONSTRAINT [PK_Settings] PRIMARY KEY CLUSTERED ([Id] ASC),
        CONSTRAINT [UX_Settings_SettingKey] UNIQUE ([SettingKey])
    );
END
GO


IF NOT EXISTS (SELECT 1 FROM [dbo].[Sports] WHERE [Name] = 'Cricket')
BEGIN
    INSERT INTO [dbo].[Sports] ([Name], [Description], [IsActive])
    VALUES ('Cricket', 'Indoor synthetic turf pitch with high-grade netting, floodlights, and professional bowling machines.', 1);
END
IF NOT EXISTS (SELECT 1 FROM [dbo].[Sports] WHERE [Name] = 'Football')
BEGIN
    INSERT INTO [dbo].[Sports] ([Name], [Description], [IsActive])
    VALUES ('Football', 'FIFA-standard 5v5 and 7v7 artificial astro-turf fields with rebound walls and digital scoreboards.', 1);
END
GO
-- Seed Sample Turfs
DECLARE @CricketId INT = (SELECT Id FROM [dbo].[Sports] WHERE [Name] = 'Cricket');
DECLARE @FootballId INT = (SELECT Id FROM [dbo].[Sports] WHERE [Name] = 'Football');
IF NOT EXISTS (SELECT 1 FROM [dbo].[Turfs] WHERE [Name] = 'Pro Cricket Pitch Alpha')
BEGIN
    INSERT INTO [dbo].[Turfs] ([SportId], [Name], [Location], [HourlyRate], [Capacity], [ImageUrl], [Description], [IsActive])
    VALUES (@CricketId, 'Pro Cricket Pitch Alpha', 'Main Complex - Zone A', 3000.00, 12, '/images/turfs/cricket-alpha.jpg', 'Premium indoor box cricket arena with high bounce pitch, perimeter netting, and LED arena lights.', 1);
END
IF NOT EXISTS (SELECT 1 FROM [dbo].[Turfs] WHERE [Name] = 'Pro Cricket Pitch Beta')
BEGIN
    INSERT INTO [dbo].[Turfs] ([SportId], [Name], [Location], [HourlyRate], [Capacity], [ImageUrl], [Description], [IsActive])
    VALUES (@CricketId, 'Pro Cricket Pitch Beta', 'Main Complex - Zone B', 2500.00, 12, '/images/turfs/cricket-beta.jpg', 'Standard indoor cricket pitch optimized for casual group matches and training sessions.', 1);
END
IF NOT EXISTS (SELECT 1 FROM [dbo].[Turfs] WHERE [Name] = 'Apex 5v5 Football Field')
BEGIN
    INSERT INTO [dbo].[Turfs] ([SportId], [Name], [Location], [HourlyRate], [Capacity], [ImageUrl], [Description], [IsActive])
    VALUES (@FootballId, 'Apex 5v5 Football Field', 'Field Arena - Pitch 1', 4000.00, 10, '/images/turfs/football-5v5.jpg', 'Shock-absorbing turf field suitable for 5-a-side football with spectator seating and sound system.', 1);
END
IF NOT EXISTS (SELECT 1 FROM [dbo].[Turfs] WHERE [Name] = 'Champions 7v7 Arena')
BEGIN
    INSERT INTO [dbo].[Turfs] ([SportId], [Name], [Location], [HourlyRate], [Capacity], [ImageUrl], [Description], [IsActive])
    VALUES (@FootballId, 'Champions 7v7 Arena', 'Field Arena - Pitch 2', 6000.00, 14, '/images/turfs/football-7v7.jpg', 'Spacious 7-a-side AstroTurf arena featuring professional goalposts and tournament bench seating.', 1);
END
GO
-- Seed Admin User (Username: admin, Password: Admin@12345, Salted Hash)
IF NOT EXISTS (SELECT 1 FROM [dbo].[AdminUsers] WHERE [Username] = 'admin')
BEGIN
    INSERT INTO [dbo].[AdminUsers] ([Username], [Email], [PasswordHash], [FullName], [Role], [IsActive])
    VALUES (
        'admin',
        'admin@arenahub.com',
        '$2a$11$q9hM63wP3bFp5x9bVf1E3u7x0N.kY4q1JzW8yV9kL2mN5oP3qR4sT', -- Admin@12345
        'System Administrator',
        'SuperAdmin',
        1
    );
END
GO
-- Seed Default System Settings (50% Advance & Payment Accounts)
IF NOT EXISTS (SELECT 1 FROM [dbo].[Settings] WHERE [SettingKey] = 'AdvancePercentage')
BEGIN
    INSERT INTO [dbo].[Settings] ([SettingKey], [SettingValue], [Description])
    VALUES ('AdvancePercentage', '50', 'Percentage of total booking amount required as advance payment (default 50%).');
END
IF NOT EXISTS (SELECT 1 FROM [dbo].[Settings] WHERE [SettingKey] = 'EasypaisaAccount')
BEGIN
    INSERT INTO [dbo].[Settings] ([SettingKey], [SettingValue], [Description])
    VALUES ('EasypaisaAccount', '0300-1234567 | Title: ArenaHub Sports Center', 'Easypaisa account details for manual advance payments.');
END
IF NOT EXISTS (SELECT 1 FROM [dbo].[Settings] WHERE [SettingKey] = 'JazzCashAccount')
BEGIN
    INSERT INTO [dbo].[Settings] ([SettingKey], [SettingValue], [Description])
    VALUES ('JazzCashAccount', '0300-7654321 | Title: ArenaHub Sports Center', 'JazzCash account details for manual advance payments.');
END
IF NOT EXISTS (SELECT 1 FROM [dbo].[Settings] WHERE [SettingKey] = 'BankDetails')
BEGIN
    INSERT INTO [dbo].[Settings] ([SettingKey], [SettingValue], [Description])
    VALUES ('BankDetails', 'Meezan Bank | Title: ArenaHub Private Ltd | IBAN: PK36MEZN0001234567890101', 'Bank Transfer account details for manual advance payments.');
END
GO
-- Seed Initial Customer Reviews
IF NOT EXISTS (SELECT 1 FROM [dbo].[Reviews] WHERE [CustomerName] = 'Ali Raza')
BEGIN
    INSERT INTO [dbo].[Reviews] ([CustomerName], [Rating], [Comment], [SportName], [IsApproved])
    VALUES ('Ali Raza', 5, 'Outstanding pitch quality for indoor cricket! Lighting and netting were top notch.', 'Cricket', 1);
END
IF NOT EXISTS (SELECT 1 FROM [dbo].[Reviews] WHERE [CustomerName] = 'Hamza Khan')
BEGIN
    INSERT INTO [dbo].[Reviews] ([CustomerName], [Rating], [Comment], [SportName], [IsApproved])
    VALUES ('Hamza Khan', 5, 'Great 5v5 football turf. The booking process was super smooth and management was very helpful.', 'Football', 1);
END
GO

-- ============================================================================
-- ArenaHub - Day 2 Database Update Script
-- Updates existing ArenaHubDb database to add TurfTypes table and TurfTypeId FK to Turfs
-- ============================================================================

USE ArenaHubDb;
GO

-- 1. Create TurfTypes table
IF NOT EXISTS (SELECT * FROM sys.objects WHERE object_id = OBJECT_ID(N'[dbo].[TurfTypes]') AND type in (N'U'))
BEGIN
    CREATE TABLE [dbo].[TurfTypes] (
        [Id] INT IDENTITY(1,1) NOT NULL,
        [Name] NVARCHAR(50) NOT NULL,
        [Description] NVARCHAR(500) NULL,
        [IsActive] BIT NOT NULL CONSTRAINT [DF_TurfTypes_IsActive] DEFAULT (1),
        [CreatedAt] DATETIME2 NOT NULL CONSTRAINT [DF_TurfTypes_CreatedAt] DEFAULT (SYSUTCDATETIME()),
        CONSTRAINT [PK_TurfTypes] PRIMARY KEY CLUSTERED ([Id] ASC),
        CONSTRAINT [UX_TurfTypes_Name] UNIQUE ([Name])
    );
END
GO

-- 2. Seed TurfTypes Data
IF NOT EXISTS (SELECT 1 FROM [dbo].[TurfTypes] WHERE [Name] = 'Box Cricket Pitch')
    INSERT INTO [dbo].[TurfTypes] ([Name], [Description], [IsActive]) VALUES ('Box Cricket Pitch', 'Indoor netted box cricket pitch.', 1);

IF NOT EXISTS (SELECT 1 FROM [dbo].[TurfTypes] WHERE [Name] = '5v5 AstroTurf Field')
    INSERT INTO [dbo].[TurfTypes] ([Name], [Description], [IsActive]) VALUES ('5v5 AstroTurf Field', 'Compact 5-a-side artificial football field.', 1);

IF NOT EXISTS (SELECT 1 FROM [dbo].[TurfTypes] WHERE [Name] = '7v7 AstroTurf Arena')
    INSERT INTO [dbo].[TurfTypes] ([Name], [Description], [IsActive]) VALUES ('7v7 AstroTurf Arena', 'Full-size 7-a-side football arena.', 1);
GO

-- 3. Add TurfTypeId Column to Turfs Table
IF NOT EXISTS (SELECT * FROM sys.columns WHERE object_id = OBJECT_ID(N'[dbo].[Turfs]') AND name = 'TurfTypeId')
BEGIN
    ALTER TABLE [dbo].[Turfs] ADD [TurfTypeId] INT NULL;
END
GO

-- 4. Map Existing Turfs to default TurfTypes
DECLARE @BoxCricketId INT = (SELECT Id FROM [dbo].[TurfTypes] WHERE [Name] = 'Box Cricket Pitch');
DECLARE @FutsalId INT = (SELECT Id FROM [dbo].[TurfTypes] WHERE [Name] = '5v5 AstroTurf Field');

UPDATE [dbo].[Turfs] SET [TurfTypeId] = @BoxCricketId WHERE [SportId] = (SELECT Id FROM [dbo].[Sports] WHERE [Name] = 'Cricket') AND [TurfTypeId] IS NULL;
UPDATE [dbo].[Turfs] SET [TurfTypeId] = @FutsalId WHERE [SportId] = (SELECT Id FROM [dbo].[Sports] WHERE [Name] = 'Football') AND [TurfTypeId] IS NULL;
UPDATE [dbo].[Turfs] SET [TurfTypeId] = @BoxCricketId WHERE [TurfTypeId] IS NULL;
GO

-- 5. Enforce NOT NULL & Add Foreign Key Constraint
IF EXISTS (SELECT * FROM sys.columns WHERE object_id = OBJECT_ID(N'[dbo].[Turfs]') AND name = 'TurfTypeId' AND is_nullable = 1)
BEGIN
    ALTER TABLE [dbo].[Turfs] ALTER COLUMN [TurfTypeId] INT NOT NULL;
END

IF NOT EXISTS (SELECT * FROM sys.foreign_keys WHERE object_id = OBJECT_ID(N'[dbo].[FK_Turfs_TurfTypes]'))
BEGIN
    ALTER TABLE [dbo].[Turfs] ADD CONSTRAINT [FK_Turfs_TurfTypes] FOREIGN KEY ([TurfTypeId]) REFERENCES [dbo].[TurfTypes] ([Id]);
END
GO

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

