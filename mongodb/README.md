# Fase 6 - StreamFlow MongoDB

Archivos generados:

- `01_sql_generar_json_streamflow.sql`: consultas SQL Server con `FOR JSON PATH` para exportar JSON desde MSSQL.
- `usuarios.json`, `artistas.json`, `reproducciones.json`, `playlists.json`, `notificaciones.json`: JSON formateados para migración.
- `02_mongodb_playground_streamflow.js`: script completo para MongoDB Playground: creación de base/colecciones, carga de datos, CRUD, find, lookup, índices y lógica de negocio.

Orden recomendado:
1. Ejecutar el script MSSQL original para crear `StreamFlowDB`.
2. Ejecutar `01_sql_generar_json_streamflow.sql` si se requiere evidenciar exportación JSON desde SQL Server.
3. Abrir `02_mongodb_playground_streamflow.js` en VS Code MongoDB Playground.
4. Conectarse a MongoDB local o Atlas y ejecutar el playground.
5. Tomar capturas de colecciones, índices, consultas CRUD, consultas find, `$lookup` y `explain`.
