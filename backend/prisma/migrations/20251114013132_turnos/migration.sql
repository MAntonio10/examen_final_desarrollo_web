BEGIN TRY

BEGIN TRAN;

-- CreateTable
CREATE TABLE [dbo].[turnos] (
    [id] INT NOT NULL IDENTITY(1,1),
    [nombreCliente] NVARCHAR(255) NOT NULL,
    [tipoTramite] NVARCHAR(500) NOT NULL,
    [prioridad] NVARCHAR(50) NOT NULL,
    [fechaCreacion] DATETIME2 NOT NULL CONSTRAINT [turnos_fechaCreacion_df] DEFAULT CURRENT_TIMESTAMP,
    [atendido] BIT NOT NULL CONSTRAINT [turnos_atendido_df] DEFAULT 0,
    CONSTRAINT [turnos_pkey] PRIMARY KEY CLUSTERED ([id])
);

COMMIT TRAN;

END TRY
BEGIN CATCH

IF @@TRANCOUNT > 0
BEGIN
    ROLLBACK TRAN;
END;
THROW

END CATCH
