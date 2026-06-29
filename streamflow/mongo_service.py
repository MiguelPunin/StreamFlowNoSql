import json
import os
from pathlib import Path

from pymongo import MongoClient
from pymongo.errors import PyMongoError, ServerSelectionTimeoutError


BASE_DIR = Path(__file__).resolve().parent.parent
MONGO_DIR = BASE_DIR / "mongodb"
MONGO_URI = os.getenv("MONGODB_URI", "mongodb://localhost:27017/")
MONGO_DB_NAME = os.getenv("MONGODB_DB", "streamflow_nosql")


COLLECTION_FILES = {
    "usuarios": "usuarios.json",
    "artistas": "artistas.json",
    "playlists": "playlists.json",
    "reproducciones": "reproducciones.json",
    "notificaciones": "notificaciones.json",
}


def load_json_collection(collection_name):
    file_name = COLLECTION_FILES[collection_name]
    path = MONGO_DIR / file_name
    with path.open("r", encoding="utf-8") as file:
        return json.load(file)


def get_mongo_database():
    client = MongoClient(MONGO_URI, serverSelectionTimeoutMS=1500)
    client.admin.command("ping")
    return client[MONGO_DB_NAME]


def get_collection_documents(collection_name, limit=100):
    try:
        db = get_mongo_database()
        documents = list(db[collection_name].find({}, {"_id": 0}).limit(limit))
        return documents, "MongoDB"
    except (PyMongoError, ServerSelectionTimeoutError, OSError):
        return load_json_collection(collection_name)[:limit], "JSON demo"


def build_mongo_dashboard():
    usuarios, source = get_collection_documents("usuarios", 200)
    artistas, _ = get_collection_documents("artistas", 200)
    playlists, _ = get_collection_documents("playlists", 200)
    reproducciones, _ = get_collection_documents("reproducciones", 500)
    notificaciones, _ = get_collection_documents("notificaciones", 200)

    usuarios_activos = [u for u in usuarios if u.get("estado") == "Activo"]
    usuarios_por_tipo = {}
    for usuario in usuarios:
        tipo = usuario.get("tipoUsuario", "Sin tipo")
        usuarios_por_tipo[tipo] = usuarios_por_tipo.get(tipo, 0) + 1

    top_artistas = sorted(
        artistas,
        key=lambda item: sum(len(album.get("canciones", [])) for album in item.get("albumes", [])),
        reverse=True,
    )[:8]

    artistas_resumen = []
    for artista in top_artistas:
        albumes = artista.get("albumes", [])
        canciones = sum(len(album.get("canciones", [])) for album in albumes)
        artistas_resumen.append(
            {
                "nombre": artista.get("nombreArtistico"),
                "pais": artista.get("pais"),
                "albumes": len(albumes),
                "canciones": canciones,
            }
        )

    playlists_resumen = []
    for playlist in playlists[:8]:
        playlists_resumen.append(
            {
                "nombre": playlist.get("nombrePlaylist"),
                "tipo": playlist.get("tipoPlaylist"),
                "creador": playlist.get("creador", {}).get("nombre"),
                "canciones": len(playlist.get("canciones", [])),
            }
        )

    ultimas_reproducciones = reproducciones[:10]

    return {
        "source": source,
        "database": MONGO_DB_NAME,
        "mongo_uri": MONGO_URI,
        "total_usuarios": len(usuarios),
        "usuarios_activos": len(usuarios_activos),
        "total_artistas": len(artistas),
        "total_playlists": len(playlists),
        "total_reproducciones": len(reproducciones),
        "total_notificaciones": len(notificaciones),
        "usuarios_por_tipo": [
            {"tipo": tipo, "total": total}
            for tipo, total in sorted(usuarios_por_tipo.items())
        ],
        "artistas_resumen": artistas_resumen,
        "playlists_resumen": playlists_resumen,
        "ultimas_reproducciones": ultimas_reproducciones,
    }
