-- ============================================================================
-- ArenaHub - Indoor Sports Booking Platform
-- Day 2: Core Relational Database Foundation Script for Microsoft SQL Server
-- Target Database: ArenaHubDb
-- ============================================================================

IF NOT EXISTS (SELECT name FROM sys.databases WHERE name = N'ArenaHubDb')
BEGIN
    CREATE DATABASE ArenaHubDb;
END
GO

USE ArenaHubDb;
GO

-- ----------------------------------------------------------------------------
-- 1. Sports Table
-- Represents supported sports (e.g., Cricket, Football)
-- ----------------------------------------------------------------------------
IF NOT EXISTS (SELECT * FROM sys.objects WHERE object_id = OBJECT_ID(N'[dbo].[Sports]') AND type in (N'U'))
BEGIN
    CREATE TABLE [dbo].[Sports] (
        [Id] INT IDENTITY(1,1) NOT NULL,
        [Name] NVARCHAR(50) NOT NULL,
        [Description] NVARCHAR(500) NULL,
        [IsActive] BIT NOT NULL CONSTRAINT [DF_Sports_IsActive] DEFAULT (1),
        [CreatedAt] DATETIME2 NOT NULL CONSTRAINT [DF_Sports_CreatedAt] DEFAULT (SYSUTCDATETIME()),
        CONSTRAINT [PK_Sports] PRIMARY KEY CLUSTERED ([Id] ASC),
        CONSTRAINT [UX_Sports_Name] UNIQUE ([Name])
    );
END
GO

-- ----------------------------------------------------------------------------
-- 2. TurfTypes Table
-- Represents turf classifications (e.g., Box Cricket Pitch, 5v5 AstroTurf, 7v7 AstroTurf)
-- ----------------------------------------------------------------------------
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

-- ----------------------------------------------------------------------------
-- 3. Turfs Table
-- Represents physical venues/pitches/fields for booking
-- ----------------------------------------------------------------------------
IF NOT EXISTS (SELECT * FROM sys.objects WHERE object_id = OBJECT_ID(N'[dbo].[Turfs]') AND type in (N'U'))
BEGIN
    CREATE TABLE [dbo].[Turfs] (
        [Id] INT IDENTITY(1,1) NOT NULL,
        [SportId] INT NOT NULL,
        [TurfTypeId] INT NOT NULL,
        [Name] NVARCHAR(100) NOT NULL,
        [Location] NVARCHAR(255) NOT NULL,
        [HourlyRate] DECIMAL(18,2) NOT NULL,
        [Capacity] INT NOT NULL DEFAULT (12),
        [ImageUrl] NVARCHAR(500) NULL,
        [Description] NVARCHAR(MAX) NULL,
        [IsActive] BIT NOT NULL CONSTRAINT [DF_Turfs_IsActive] DEFAULT (1),
        [CreatedAt] DATETIME2 NOT NULL CONSTRAINT [DF_Turfs_CreatedAt] DEFAULT (SYSUTCDATETIME()),
        [UpdatedAt] DATETIME2 NULL,
        CONSTRAINT [PK_Turfs] PRIMARY KEY CLUSTERED ([Id] ASC),
        CONSTRAINT [FK_Turfs_Sports] FOREIGN KEY ([SportId]) REFERENCES [dbo].[Sports] ([Id]),
        CONSTRAINT [FK_Turfs_TurfTypes] FOREIGN KEY ([TurfTypeId]) REFERENCES [dbo].[TurfTypes] ([Id])
    );

    CREATE NONCLUSTERED INDEX [IX_Turfs_Sport_TurfType] ON [dbo].[Turfs] ([SportId] ASC, [TurfTypeId] ASC);
END
GO

-- ----------------------------------------------------------------------------
-- 4. Customers Table
-- Stores guest customer contact information associated with bookings
-- ----------------------------------------------------------------------------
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

    CREATE NONCLUSTERED INDEX [IX_Customers_Email_Phone] ON [dbo].[Customers] ([Email] ASC, [Phone] ASC);
END
GO

-- ----------------------------------------------------------------------------
-- 5. Teams Table
-- Stores team information (Team Name, Captain, Contact Phone)
-- ----------------------------------------------------------------------------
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

-- ----------------------------------------------------------------------------
-- 6. Bookings Table
-- Stores booking transactions, date, time slot, amounts, and statuses
-- ----------------------------------------------------------------------------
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

    -- Non-clustered covering index to rapidly check time slot availability and prevent overlaps
    CREATE NONCLUSTERED INDEX [IX_Bookings_Turf_Date_Status] ON [dbo].[Bookings]
    ([TurfId] ASC, [BookingDate] ASC, [Status] ASC)
    INCLUDE ([StartTime], [EndTime]);
END
GO

-- ----------------------------------------------------------------------------
-- 7. Payments Table
-- Stores advance payment submissions, transaction ID, screenshot path, and approval log
-- ----------------------------------------------------------------------------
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
        [RejectionReason] NVARCHAR(500) NULL,
        CONSTRAINT [PK_Payments] PRIMARY KEY CLUSTERED ([Id] ASC),
        CONSTRAINT [FK_Payments_Bookings] FOREIGN KEY ([BookingId]) REFERENCES [dbo].[Bookings] ([Id]) ON DELETE CASCADE
    );
END
GO

-- ============================================================================
-- SEED DATA INITIALIZATION
-- ============================================================================

-- Seed Initial Sports
IF NOT EXISTS (SELECT 1 FROM [dbo].[Sports] WHERE [Name] = 'Cricket')
BEGIN
    INSERT INTO [dbo].[Sports] ([Name], [Description], [IsActive])
    VALUES ('Cricket', 'Indoor synthetic turf box cricket with pitch netting and floodlights.', 1);
END

IF NOT EXISTS (SELECT 1 FROM [dbo].[Sports] WHERE [Name] = 'Football')
BEGIN
    INSERT INTO [dbo].[Sports] ([Name], [Description], [IsActive])
    VALUES ('Football', 'FIFA-grade 5v5 and 7v7 artificial astro-turf fields with perimeter rebounds.', 1);
END
GO

-- Seed Initial Turf Types
IF NOT EXISTS (SELECT 1 FROM [dbo].[TurfTypes] WHERE [Name] = 'Box Cricket Pitch')
BEGIN
    INSERT INTO [dbo].[TurfTypes] ([Name], [Description], [IsActive])
    VALUES ('Box Cricket Pitch', 'Indoor netted box pitch designed for 6v6 to 8v8 tape-ball/leather cricket.', 1);
END

IF NOT EXISTS (SELECT 1 FROM [dbo].[TurfTypes] WHERE [Name] = '5v5 AstroTurf Field')
BEGIN
    INSERT INTO [dbo].[TurfTypes] ([Name], [Description], [IsActive])
    VALUES ('5v5 AstroTurf Field', 'Compact 5-a-side artificial football turf field.', 1);
END

IF NOT EXISTS (SELECT 1 FROM [dbo].[TurfTypes] WHERE [Name] = '7v7 AstroTurf Arena')
BEGIN
    INSERT INTO [dbo].[TurfTypes] ([Name], [Description], [IsActive])
    VALUES ('7v7 AstroTurf Arena', 'Full-size 7-a-side football field for team fixtures.', 1);
END
GO

-- Seed Sample Turfs
DECLARE @CricketId INT = (SELECT Id FROM [dbo].[Sports] WHERE [Name] = 'Cricket');
DECLARE @FootballId INT = (SELECT Id FROM [dbo].[Sports] WHERE [Name] = 'Football');
DECLARE @BoxCricketTypeId INT = (SELECT Id FROM [dbo].[TurfTypes] WHERE [Name] = 'Box Cricket Pitch');
DECLARE @FutsalTypeId INT = (SELECT Id FROM [dbo].[TurfTypes] WHERE [Name] = '5v5 AstroTurf Field');

IF NOT EXISTS (SELECT 1 FROM [dbo].[Turfs] WHERE [Name] = 'Arena Cricket Pitch Alpha')
BEGIN
    INSERT INTO [dbo].[Turfs] ([SportId], [TurfTypeId], [Name], [Location], [HourlyRate], [Capacity], [ImageUrl], [Description], [IsActive])
    VALUES (@CricketId, @BoxCricketTypeId, 'Arena Cricket Pitch Alpha', 'Main Sports Complex - Pitch 1', 3000.00, 12, '/images/turfs/cricket-alpha.jpg', 'High bounce indoor box cricket pitch with LED lighting.', 1);
END

IF NOT EXISTS (SELECT 1 FROM [dbo].[Turfs] WHERE [Name] = 'Apex 5v5 Football Field')
BEGIN
    INSERT INTO [dbo].[Turfs] ([SportId], [TurfTypeId], [Name], [Location], [HourlyRate], [Capacity], [ImageUrl], [Description], [IsActive])
    VALUES (@FootballId, @FutsalTypeId, 'Apex 5v5 Football Field', 'Main Sports Complex - Field 1', 4000.00, 10, '/images/turfs/football-5v5.jpg', 'Shock-absorbing AstroTurf field with player benches.', 1);
END
GO
