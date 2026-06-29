# Fase 6 - StreamFlow MongoDB

Archivos generados:

- `01_sql_generar_json_streamflow.sql`: consultas SQL Server con `FOR JSON PATH` para exportar JSON desde MSSQL.
- `usuarios.json`, `artistas.json`, `reproducciones.json`, `playlists.json`, `notificaciones.json`: JSON formateados para migracion.
- `02_mongodb_playground_streamflow.js`: script completo para MongoDB Playground: creacion de base/colecciones, carga de datos, CRUD, find, lookup, indices y logica de negocio.
- `COMPASS_SETUP.md`: pasos para crear `StreamFlowDB_NoSQL` en MongoDB Compass e importar los JSON.
- `ready/*.json`: archivos preparados para Compass, generados por `scripts/prepare_mongodb_json.py`.

Orden recomendado:
1. Ejecutar el script MSSQL original para crear `StreamFlowDB`.
2. Ejecutar `01_sql_generar_json_streamflow.sql` si se requiere evidenciar exportacion JSON desde SQL Server.
3. Ejecutar `python scripts\prepare_mongodb_json.py`.
4. Seguir `COMPASS_SETUP.md` para crear e importar `StreamFlowDB_NoSQL` en MongoDB Compass.
5. Si necesitas evidencias avanzadas de CRUD, abrir `02_mongodb_playground_streamflow.js` en VS Code MongoDB Playground.
6. Tomar capturas de colecciones, indices, consultas CRUD, consultas find, `$lookup` y `explain`.
