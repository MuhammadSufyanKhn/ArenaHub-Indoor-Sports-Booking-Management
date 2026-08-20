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
