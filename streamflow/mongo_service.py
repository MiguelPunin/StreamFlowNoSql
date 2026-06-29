import os
from collections import Counter
from datetime import datetime, timezone
from functools import lru_cache

from pymongo import MongoClient


MONGO_URI = os.getenv("MONGO_URI", "mongodb://localhost:27017/")
MONGO_DB_NAME = os.getenv("MONGO_DB_NAME", "StreamFlowDB_NoSQL")


@lru_cache(maxsize=1)
def get_database():
    client = MongoClient(MONGO_URI)
    return client[MONGO_DB_NAME]


def now_utc():
    return datetime.now(timezone.utc).replace(microsecond=0)


def normalize_date(value):
    if isinstance(value, datetime):
        return value
    if isinstance(value, dict) and "$date" in value:
        raw = value["$date"]
        if isinstance(raw, str):
            return datetime.fromisoformat(raw.replace("Z", "+00:00"))
    if isinstance(value, str):
        try:
            return datetime.fromisoformat(value.replace("Z", "+00:00"))
        except ValueError:
            return None
    return None


def next_sequence(collection_name, field_name):
    db = get_database()
    docs = list(db[collection_name].find({}, {field_name: 1, "_id": 0}))
    values = [doc.get(field_name, 0) for doc in docs if isinstance(doc.get(field_name), int)]
    return (max(values) if values else 0) + 1


def list_users():
    db = get_database()
    return list(db.usuarios.find({}, {"_id": 0}).sort("idUsuario", 1))


def list_active_users():
    return [user for user in list_users() if user.get("estado") == "Activo"]


def get_user_by_id(user_id):
    db = get_database()
    return db.usuarios.find_one({"idUsuario": int(user_id)}, {"_id": 0})


def get_user_by_credentials(email, password):
    db = get_database()
    return db.usuarios.find_one(
        {"email": email, "contrasena": str(password)},
        {"_id": 0},
    )


def create_user(nombre, email, contrasena, tipo):
    db = get_database()
    user = {
        "idUsuario": next_sequence("usuarios", "idUsuario"),
        "nombre": nombre,
        "email": email,
        "contrasena": str(contrasena),
        "tipoUsuario": tipo,
        "estado": "Activo",
        "suscripciones": [],
        "artistasSeguidos": [],
        "cancionesLike": [],
    }
    db.usuarios.insert_one(user)
    return user


def update_user(user_id, nombre, email, contrasena, tipo, estado):
    db = get_database()
    db.usuarios.update_one(
        {"idUsuario": int(user_id)},
        {"$set": {
            "nombre": nombre,
            "email": email,
            "contrasena": str(contrasena),
            "tipoUsuario": tipo,
            "estado": estado,
        }},
    )


def delete_user(user_id):
    db = get_database()
    user_id = int(user_id)
    db.usuarios.delete_one({"idUsuario": user_id})
    db.playlists.delete_many({"creador.idUsuario": user_id})


def list_artists():
    db = get_database()
    return list(db.artistas.find({}, {"_id": 0}).sort("idArtista", 1))


def get_artist_by_id(artist_id):
    db = get_database()
    return db.artistas.find_one({"idArtista": int(artist_id)}, {"_id": 0})


def list_discograficas():
    discograficas = {}
    for artist in list_artists():
        discografica = artist.get("discografica") or {}
        disc_id = discografica.get("idDiscografica")
        if disc_id is not None:
            discograficas[disc_id] = {
                "id": disc_id,
                "nombre": discografica.get("nombreDisquera", "Sin discografica"),
                "pais": discografica.get("paisDisquera"),
            }
    return sorted(discograficas.values(), key=lambda item: item["nombre"])


def get_discografica_by_id(discografica_id):
    discografica_id = int(discografica_id)
    for discografica in list_discograficas():
        if discografica["id"] == discografica_id:
            return discografica
    return {"id": discografica_id, "nombre": "Sin discografica", "pais": ""}


def create_artist(nombre, biografia, pais, estado, discografica_id):
    db = get_database()
    discografica = get_discografica_by_id(discografica_id)
    artist = {
        "idArtista": next_sequence("artistas", "idArtista"),
        "nombreArtistico": nombre,
        "biografia": biografia,
        "pais": pais,
        "estadoArtista": estado,
        "discografica": {
            "idDiscografica": discografica["id"],
            "nombreDisquera": discografica["nombre"],
            "paisDisquera": discografica.get("pais", ""),
        },
        "albumes": [],
    }
    db.artistas.insert_one(artist)
    return artist


def update_artist(artist_id, nombre, biografia, pais, estado, discografica_id):
    db = get_database()
    discografica = get_discografica_by_id(discografica_id)
    db.artistas.update_one(
        {"idArtista": int(artist_id)},
        {"$set": {
            "nombreArtistico": nombre,
            "biografia": biografia,
            "pais": pais,
            "estadoArtista": estado,
            "discografica": {
                "idDiscografica": discografica["id"],
                "nombreDisquera": discografica["nombre"],
                "paisDisquera": discografica.get("pais", ""),
            },
        }},
    )


def delete_artist(artist_id):
    db = get_database()
    db.artistas.delete_one({"idArtista": int(artist_id)})


def list_songs():
    songs = []
    for artist in list_artists():
        for album in artist.get("albumes", []):
            for song in album.get("canciones", []):
                songs.append({
                    "idCancion": song.get("idCancion"),
                    "titulo": str(song.get("titulo", "")),
                    "duracionSeg": song.get("duracionSeg", 0),
                    "estadoCancion": song.get("estadoCancion", "Activo"),
                    "album": album.get("titulo", ""),
                    "idAlbum": album.get("idAlbum"),
                    "fechaLanzamiento": normalize_date(album.get("fechaLanzamiento")),
                    "tipoAlbum": album.get("tipo", "Album"),
                    "artista": artist.get("nombreArtistico", ""),
                    "idArtista": artist.get("idArtista"),
                })
    return songs


def get_song_by_id(song_id):
    song_id = int(song_id)
    for song in list_songs():
        if song["idCancion"] == song_id:
            return song
    return None


def list_albums():
    albums = []
    for artist in list_artists():
        for album in artist.get("albumes", []):
            albums.append({
                "idAlbum": album.get("idAlbum"),
                "titulo": album.get("titulo", ""),
                "fechaLanzamiento": normalize_date(album.get("fechaLanzamiento")),
                "tipo": album.get("tipo", "Album"),
                "artista": artist.get("nombreArtistico", ""),
                "canciones": len(album.get("canciones", [])),
            })
    return albums


def list_playlists():
    db = get_database()
    playlists = list(db.playlists.find({}, {"_id": 0}))
    return sorted(
        playlists,
        key=lambda playlist: (
            normalize_date(playlist.get("fechaCreacion")) or datetime.min.replace(tzinfo=timezone.utc),
            playlist.get("idPlaylist", 0),
        ),
        reverse=True,
    )


def get_playlist_by_id(playlist_id):
    db = get_database()
    return db.playlists.find_one({"idPlaylist": int(playlist_id)}, {"_id": 0})


def create_playlist(nombre, tipo, creador_id):
    db = get_database()
    user = get_user_by_id(creador_id)
    if not user:
        return None
    playlist = {
        "idPlaylist": next_sequence("playlists", "idPlaylist"),
        "nombrePlaylist": nombre,
        "tipoPlaylist": tipo,
        "fechaCreacion": now_utc(),
        "creador": {
            "idUsuario": user["idUsuario"],
            "nombre": user["nombre"],
        },
        "canciones": [],
    }
    db.playlists.insert_one(playlist)
    return playlist


def add_song_to_playlist(playlist_id, song_id, added_by_user_id):
    db = get_database()
    playlist = get_playlist_by_id(playlist_id)
    song = get_song_by_id(song_id)
    if not playlist or not song:
        return
    song_id = int(song_id)
    if any(item.get("idCancion") == song_id for item in playlist.get("canciones", [])):
        return
    db.playlists.update_one(
        {"idPlaylist": int(playlist_id)},
        {"$push": {
            "canciones": {
                "idCancion": song["idCancion"],
                "titulo": song["titulo"],
                "artista": song["artista"],
                "album": song["album"],
                "idUsuarioAgrego": int(added_by_user_id),
                "fechaAgregado": now_utc(),
            }
        }},
    )


def remove_song_from_playlist(playlist_id, song_id):
    db = get_database()
    db.playlists.update_one(
        {"idPlaylist": int(playlist_id)},
        {"$pull": {"canciones": {"idCancion": int(song_id)}}},
    )


def list_available_songs_for_playlist(playlist_id):
    playlist = get_playlist_by_id(playlist_id)
    if not playlist:
        return []
    selected_ids = {song.get("idCancion") for song in playlist.get("canciones", [])}
    songs = [song for song in list_songs() if song.get("estadoCancion") == "Activo" and song.get("idCancion") not in selected_ids]
    return sorted(songs, key=lambda song: (song.get("artista", ""), song.get("titulo", "")))


def add_like_to_user(user_id, song_id):
    db = get_database()
    user = get_user_by_id(user_id)
    song = get_song_by_id(song_id)
    if not user or not song:
        return
    song_id = int(song_id)
    if any(item.get("idCancion") == song_id for item in user.get("cancionesLike", [])):
        return
    db.usuarios.update_one(
        {"idUsuario": int(user_id)},
        {"$push": {
            "cancionesLike": {
                "idCancion": song["idCancion"],
                "titulo": song["titulo"],
                "fechaLike": now_utc(),
            }
        }},
    )


def remove_like_from_user(user_id, song_id):
    db = get_database()
    db.usuarios.update_one(
        {"idUsuario": int(user_id)},
        {"$pull": {"cancionesLike": {"idCancion": int(song_id)}}},
    )


def build_report_data():
    users = list_users()
    artists = list_artists()
    albums = list_albums()
    songs = list_songs()
    playlists = list_playlists()

    song_map = {song["idCancion"]: song for song in songs}
    song_like_counter = Counter()
    for user in users:
        for like in user.get("cancionesLike", []):
            song_like_counter[like.get("idCancion")] += 1

    canciones_top = []
    for song_id, total in song_like_counter.most_common(10):
        song = song_map.get(song_id)
        if song:
            canciones_top.append({
                "titulo": song["titulo"],
                "artista": song["artista"],
                "album": song["album"],
                "likes": total,
            })

    playlists_top = sorted([
        {
            "nombre": playlist.get("nombrePlaylist", ""),
            "tipo": playlist.get("tipoPlaylist", ""),
            "creador": (playlist.get("creador") or {}).get("nombre", ""),
            "canciones": len(playlist.get("canciones", [])),
        }
        for playlist in playlists
    ], key=lambda item: (-item["canciones"], item["nombre"]))[:10]

    artistas_top = sorted([
        {
            "nombre": artist.get("nombreArtistico", ""),
            "canciones": sum(len(album.get("canciones", [])) for album in artist.get("albumes", [])),
            "albumes": len(artist.get("albumes", [])),
        }
        for artist in artists
    ], key=lambda item: (-item["canciones"], item["nombre"]))[:10]

    playlist_counter = Counter(playlist.get("creador", {}).get("idUsuario") for playlist in playlists)
    usuarios_likes = sorted([
        {
            "nombre": user.get("nombre", ""),
            "email": user.get("email", ""),
            "tipo": user.get("tipoUsuario", ""),
            "likes": len(user.get("cancionesLike", [])),
        }
        for user in users
    ], key=lambda item: (-item["likes"], item["nombre"]))[:10]

    usuarios_playlists = sorted([
        {
            "nombre": user.get("nombre", ""),
            "email": user.get("email", ""),
            "tipo": user.get("tipoUsuario", ""),
            "playlists": playlist_counter.get(user.get("idUsuario"), 0),
        }
        for user in users
    ], key=lambda item: (-item["playlists"], item["nombre"]))[:10]

    usuarios_desconectados = sorted([
        {
            "id": user.get("idUsuario"),
            "nombre": user.get("nombre", ""),
            "email": user.get("email", ""),
            "tipo": user.get("tipoUsuario", ""),
            "estado": user.get("estado", ""),
        }
        for user in users if user.get("estado") != "Activo"
    ], key=lambda item: item["id"], reverse=True)[:12]

    return {
        "total_usuarios": len(users),
        "usuarios_activos": sum(1 for user in users if user.get("estado") == "Activo"),
        "usuarios_inactivos": sum(1 for user in users if user.get("estado") != "Activo"),
        "total_artistas": len(artists),
        "total_albumes": len(albums),
        "total_canciones": len(songs),
        "total_playlists": len(playlists),
        "total_likes": sum(len(user.get("cancionesLike", [])) for user in users),
        "usuarios_por_tipo": [
            {"tipo": tipo, "total": total}
            for tipo, total in Counter(user.get("tipoUsuario", "Sin tipo") for user in users).most_common()
        ],
        "usuarios_por_estado": [
            {"estado": estado, "total": total}
            for estado, total in Counter(user.get("estado", "Sin estado") for user in users).most_common()
        ],
        "canciones_top": canciones_top,
        "playlists_top": playlists_top,
        "artistas_top": artistas_top,
        "usuarios_likes": usuarios_likes,
        "usuarios_playlists": usuarios_playlists,
        "usuarios_desconectados": usuarios_desconectados,
    }
