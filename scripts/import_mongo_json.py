from pathlib import Path
import json

from pymongo import MongoClient


BASE_DIR = Path(__file__).resolve().parent.parent
MONGO_DIR = BASE_DIR / "mongodb"
MONGO_URI = "mongodb://localhost:27017/"
DB_NAME = "streamflow_nosql"

COLLECTION_FILES = {
    "usuarios": "usuarios.json",
    "artistas": "artistas.json",
    "playlists": "playlists.json",
    "reproducciones": "reproducciones.json",
    "notificaciones": "notificaciones.json",
}


def main():
    client = MongoClient(MONGO_URI, serverSelectionTimeoutMS=5000)
    client.admin.command("ping")
    db = client[DB_NAME]

    for collection_name, file_name in COLLECTION_FILES.items():
        with (MONGO_DIR / file_name).open("r", encoding="utf-8") as file:
            documents = json.load(file)

        collection = db[collection_name]
        collection.delete_many({})
        if documents:
            collection.insert_many(documents)
        print(f"{collection_name}: {len(documents)} documentos importados")


if __name__ == "__main__":
    main()
