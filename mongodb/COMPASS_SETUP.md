# StreamFlow en MongoDB Compass

Este proyecto ya incluye los JSON base en `mongodb/`. Antes de importarlos en Compass, genera una version preparada con fechas en Extended JSON.

## 1. Generar archivos listos para Compass

Desde la raiz del proyecto ejecuta:

```powershell
python scripts\prepare_mongodb_json.py
```

Eso crea estos archivos en `mongodb\ready\`:

- `usuarios.json`
- `artistas.json`
- `playlists.json`
- `reproducciones.json`
- `notificaciones.json`

El script corrige estos detalles de migracion:

- Convierte fechas a `{"$date": ...}` para que MongoDB las guarde como tipo fecha.
- Reemplaza valores `GETDATE()` por la fecha actual de importacion.
- Convierte `contrasena` a texto.
- Corrige el titulo numerico `512` para que quede como cadena.

## 2. Crear la base en MongoDB Compass

1. Abre MongoDB Compass.
2. Conectate a tu servidor local:

```text
mongodb://localhost:27017
```

3. Haz clic en `Create database`.
4. Usa estos valores:

- Database Name: `StreamFlowDB_NoSQL`
- Collection Name: `usuarios`

## 3. Importar las colecciones

Importa cada archivo de `mongodb\ready\` en su coleccion del mismo nombre:

1. En la coleccion, clic en `Add Data`.
2. Selecciona `Import JSON or CSV file`.
3. Escoge el archivo correspondiente.
4. Tipo de archivo: `JSON`.
5. Repite para:

- `usuarios`
- `artistas`
- `playlists`
- `reproducciones`
- `notificaciones`

Si `notificaciones.json` esta vacio (`[]`), la coleccion quedara creada sin documentos y eso esta bien.

## 4. Verificar rapidamente

Despues de importar, deberias ver:

- `usuarios`: 15 documentos
- `artistas`: 63 documentos
- `playlists`: 8 documentos
- `reproducciones`: 30 documentos
- `notificaciones`: 0 documentos

## 5. Siguiente paso en la app

Cuando la base ya exista en Compass, el siguiente cambio en Django sera:

- agregar cliente MongoDB,
- centralizar acceso a colecciones,
- reemplazar consultas SQL en `streamflow\views.py`.

La app todavia sigue apuntando a SQL Server en `config\settings.py`, asi que esta guia prepara la base pero aun no cambia las conexiones de Django.
