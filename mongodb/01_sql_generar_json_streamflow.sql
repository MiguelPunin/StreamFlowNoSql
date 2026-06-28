/* ============================================================
   StreamFlowDB - Script SQL para generar JSON de migración a MongoDB
   Ejecutar en SQL Server Management Studio sobre la base StreamFlowDB.
   Cada bloque devuelve JSON formateado para guardarlo como archivo .json.
   ============================================================ */

USE StreamFlowDB;
GO

/* 1. usuarios.json: usuarios con suscripciones y pagos embebidos */
SELECT
    u.idUsuario,
    u.nombre,
    u.email,
    u.contrasena,
    u.fechaRegistro,
    u.estado,
    u.tipoUsuario,
    JSON_QUERY((
        SELECT
            s.idSuscripcion,
            s.tipoPlan,
            s.fechaInicio,
            s.fechaVencimiento,
            s.estadoSuscripcion,
            JSON_QUERY((
                SELECT p.idPago, p.monto, p.fechaPago, p.metodoPago, p.resultado
                FROM Finanzas.Pago p
                WHERE p.idSuscripcion = s.idSuscripcion
                FOR JSON PATH
            )) AS pagos
        FROM Finanzas.Suscripcion s
        WHERE s.idUsuario = u.idUsuario
        FOR JSON PATH
    )) AS suscripciones,
    JSON_QUERY((
        SELECT lc.idCancion, c.titulo, lc.fechaLike
        FROM Interaccion.LikeCancion lc
        INNER JOIN Catalogo.Cancion c ON c.idCancion = lc.idCancion
        WHERE lc.idUsuario = u.idUsuario
        FOR JSON PATH
    )) AS cancionesLike,
    JSON_QUERY((
        SELECT sa.idArtista, a.nombreArtistico, sa.fechaSeguimiento
        FROM Interaccion.SeguimientoArtista sa
        INNER JOIN Catalogo.Artista a ON a.idArtista = sa.idArtista
        WHERE sa.idUsuario = u.idUsuario
        FOR JSON PATH
    )) AS artistasSeguidos
FROM Seguridad.Usuario u
FOR JSON PATH, INCLUDE_NULL_VALUES;
GO

/* 2. artistas.json: artistas con discográfica, álbumes y canciones embebidas */
SELECT
    a.idArtista,
    a.nombreArtistico,
    a.biografia,
    a.pais,
    a.estadoArtista,
    JSON_QUERY((
        SELECT d.idDiscografica, d.nombreDisquera, d.paisDisquera
        FROM Catalogo.Discografia d
        WHERE d.idDiscografica = a.idDiscografica
        FOR JSON PATH, WITHOUT_ARRAY_WRAPPER
    )) AS discografica,
    JSON_QUERY((
        SELECT
            al.idAlbum,
            al.titulo,
            al.fechaLanzamiento,
            al.tipo,
            JSON_QUERY((
                SELECT
                    c.idCancion,
                    c.titulo,
                    c.duracionSeg,
                    c.estadoCancion,
                    JSON_QUERY((
                        SELECT g.nombreGenero
                        FROM Catalogo.CancionGenero cg
                        INNER JOIN Catalogo.Genero g ON g.idGenero = cg.idGenero
                        WHERE cg.idCancion = c.idCancion
                        FOR JSON PATH
                    )) AS generos
                FROM Catalogo.Cancion c
                WHERE c.idAlbum = al.idAlbum
                FOR JSON PATH
            )) AS canciones
        FROM Catalogo.Album al
        WHERE al.idArtista = a.idArtista
        FOR JSON PATH
    )) AS albumes
FROM Catalogo.Artista a
FOR JSON PATH, INCLUDE_NULL_VALUES;
GO

/* 3. reproducciones.json */
SELECT
    r.idReproduccion,
    JSON_QUERY((SELECT u.idUsuario, u.nombre, u.email FOR JSON PATH, WITHOUT_ARRAY_WRAPPER)) AS usuario,
    JSON_QUERY((SELECT c.idCancion, c.titulo, ar.nombreArtistico AS artista, al.titulo AS album FOR JSON PATH, WITHOUT_ARRAY_WRAPPER)) AS cancion,
    r.fechaReproduccion,
    r.paisReproduccion,
    r.duracionEscuchada,
    r.fueSaltada
FROM Interaccion.Reproduccion r
INNER JOIN Seguridad.Usuario u ON u.idUsuario = r.idUsuario
INNER JOIN Catalogo.Cancion c ON c.idCancion = r.idCancion
INNER JOIN Catalogo.Album al ON al.idAlbum = c.idAlbum
INNER JOIN Catalogo.Artista ar ON ar.idArtista = al.idArtista
FOR JSON PATH, INCLUDE_NULL_VALUES;
GO

/* 4. playlists.json */
SELECT
    p.idPlaylist,
    p.nombrePlaylist,
    p.tipoPlaylist,
    p.fechaCreacion,
    JSON_QUERY((SELECT u.idUsuario, u.nombre, u.email FOR JSON PATH, WITHOUT_ARRAY_WRAPPER)) AS creador,
    JSON_QUERY((
        SELECT c.idCancion, c.titulo, ar.nombreArtistico AS artista, al.titulo AS album, pc.idUsuarioAgrego, pc.fechaAgregado
        FROM Interaccion.PlaylistCancion pc
        INNER JOIN Catalogo.Cancion c ON c.idCancion = pc.idCancion
        INNER JOIN Catalogo.Album al ON al.idAlbum = c.idAlbum
        INNER JOIN Catalogo.Artista ar ON ar.idArtista = al.idArtista
        WHERE pc.idPlaylist = p.idPlaylist
        FOR JSON PATH
    )) AS canciones
FROM Interaccion.Playlist p
INNER JOIN Seguridad.Usuario u ON u.idUsuario = p.idUsuarioCreador
FOR JSON PATH, INCLUDE_NULL_VALUES;
GO
