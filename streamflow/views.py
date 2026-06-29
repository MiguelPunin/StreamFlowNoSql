from django.shortcuts import render, redirect
from datetime import datetime
from .db import usuarios_col, artistas_col, playlists_col, reproducciones_col

def index(request):
    return redirect('login')


def avatar_url(nombre):

    nombre_url = nombre.replace('&', 'and').replace(' ', '+')
    return 'https://ui-avatars.com/api/?name=' + nombre_url + '&background=10b981&color=ffffff&size=512&bold=true'


ARTISTAS_IMAGENES = {
    'Bad Bunny': 'https://commons.wikimedia.org/wiki/Special:FilePath/Bad%20Bunny%202019%20by%20Glenn%20Francis%20(cropped).jpg',
    'Drake': 'https://commons.wikimedia.org/wiki/Special:FilePath/Drake%20at%20July%202016.jpg',
    'The Weeknd': 'https://commons.wikimedia.org/wiki/Special:FilePath/The%20Weeknd%20Portrait%20by%20Brian%20Ziff.jpg',
    'Taylor Swift': 'https://commons.wikimedia.org/wiki/Special:FilePath/Taylor%20Swift%20at%20the%202023%20MTV%20Video%20Music%20Awards.png',
    'Billie Eilish': 'https://commons.wikimedia.org/wiki/Special:FilePath/Billie%20Eilish%20Vogue%202023.jpg',
    'Dua Lipa': 'https://commons.wikimedia.org/wiki/Special:FilePath/Dua%20Lipa%20%2851630298836%29.jpg',
    'Karol G': 'https://commons.wikimedia.org/wiki/Special:FilePath/Karol%20G%20interview%202023.png',
    'Rauw Alejandro': 'https://commons.wikimedia.org/wiki/Special:FilePath/Rauw%20Alejandro%202021.jpg',
    'Kendrick Lamar': 'https://commons.wikimedia.org/wiki/Special:FilePath/Kendrick%20Lamar%202018.jpg',
    'Travis Scott': 'https://commons.wikimedia.org/wiki/Special:FilePath/Travis%20Scott%20-%20Openair%20Frauenfeld%202019%2008.jpg',
    'Post Malone': 'https://commons.wikimedia.org/wiki/Special:FilePath/Post%20Malone%202018.jpg',
    'SZA': 'https://commons.wikimedia.org/wiki/Special:FilePath/SZA%20Afropunk%202015.jpg',
    'Ariana Grande': 'https://commons.wikimedia.org/wiki/Special:FilePath/Ariana%20Grande%20Grammys%20Red%20Carpet%202020.png',
    'Harry Styles': 'https://commons.wikimedia.org/wiki/Special:FilePath/Harry%20Styles%20Wembley%20June%202022%20%28cropped%29.jpg',
    'Ed Sheeran': 'https://commons.wikimedia.org/wiki/Special:FilePath/Ed%20Sheeran-6886%20%28cropped%29.jpg',
    'Miley Cyrus': 'https://commons.wikimedia.org/wiki/Special:FilePath/Miley%20Cyrus%202019%20by%20Glenn%20Francis.jpg',
    'Sabrina Carpenter': 'https://commons.wikimedia.org/wiki/Special:FilePath/Sabrina%20Carpenter%20Vogue%202020.png',
    'Shakira': 'https://commons.wikimedia.org/wiki/Special:FilePath/Shakira%202014.jpg',
    'Rosalía': 'https://commons.wikimedia.org/wiki/Special:FilePath/Rosalia%20on%20the%20red%20carpet%20at%20the%2033rd%20Goya%20Awards%20in%202019.jpg',
    'J Balvin': 'https://commons.wikimedia.org/wiki/Special:FilePath/J%20Balvin%202019%20by%20Glenn%20Francis.jpg',
    'Maluma': 'https://commons.wikimedia.org/wiki/Special:FilePath/Maluma%20interview%202018.png',
    'Imagine Dragons': 'https://commons.wikimedia.org/wiki/Special:FilePath/Imagine%20Dragons%2C%20Roundhouse%2C%20London%20%2835390234536%29.jpg',
    'Coldplay': 'https://commons.wikimedia.org/wiki/Special:FilePath/ColdplayBBC071221%20%28cropped%29.jpg',
    'Linkin Park': 'https://commons.wikimedia.org/wiki/Special:FilePath/LinkinParkBerlin2010.jpg',
    'Arctic Monkeys': 'https://commons.wikimedia.org/wiki/Special:FilePath/Arctic%20Monkeys%20-%20Orange%20Stage%20-%20Roskilde%20Festival%202014.jpg',
    'Metallica': 'https://commons.wikimedia.org/wiki/Special:FilePath/Metallica%20at%20The%20O2%20Arena%20London%202008.jpg',
    'Queen': 'https://commons.wikimedia.org/wiki/Special:FilePath/Queen%20News%20Of%20The%20World%20%281977%20Press%20Kit%20Photo%2001%29.jpg',
    'Daft Punk': 'https://commons.wikimedia.org/wiki/Special:FilePath/Daft%20Punk%20in%202013%202.jpg',
    'Calvin Harris': 'https://commons.wikimedia.org/wiki/Special:FilePath/Calvin%20Harris%20-%20Rock%20in%20Rio%20Madrid%202012%20-%2004.jpg',
    'Beyoncé': 'https://commons.wikimedia.org/wiki/Special:FilePath/Beyonce%20-%20The%20Formation%20World%20Tour%2C%20at%20Wembley%20Stadium%20in%20London%2C%20England.jpg',
    'Rihanna': 'https://commons.wikimedia.org/wiki/Special:FilePath/Rihanna%20Fenty%202018.png',
    'Bruno Mars': 'https://commons.wikimedia.org/wiki/Special:FilePath/Bruno%20Mars%2C%20Las%20Vegas%202010.jpg'
}

ARTISTAS_IMAGENES.update({
    '21 Savage': 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c1/21_Savage_2018.jpg/330px-21_Savage_2018.jpg',
    'Anuel AA': 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3c/Anuel_AA_in_2022.png/330px-Anuel_AA_in_2022.png',
    'Avicii': 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/83/Avicii_2014_003cr.jpg/330px-Avicii_2014_003cr.jpg',
    'Bizarrap': 'https://upload.wikimedia.org/wikipedia/commons/thumb/f/ff/2023-11-16_Gala_de_los_Latin_Grammy%2C_04_%28cropped%29_%282%29.jpg/330px-2023-11-16_Gala_de_los_Latin_Grammy%2C_04_%28cropped%29_%282%29.jpg',
    'Daddy Yankee': 'https://upload.wikimedia.org/wikipedia/commons/b/b7/Daddy_Yankee_-_The_Kingdom_%28Official_Q_%26_A%29.png',
    'Drake': 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/15/Drake_at_The_Carter_Effect_2017_%2836818935200%29_%28cropped%29.jpg/330px-Drake_at_The_Carter_Effect_2017_%2836818935200%29_%28cropped%29.jpg',
    'Dua Lipa': 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/16/Glasto24_28_300624_%28259_of_545%29_%2853838014719%29_%28cropped%29.jpg/330px-Glasto24_28_300624_%28259_of_545%29_%2853838014719%29_%28cropped%29.jpg',
    'Eladio Carrión': 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/71/Eladio_Carrion_%28p-B3-_Ng8bg%29.png/330px-Eladio_Carrion_%28p-B3-_Ng8bg%29.png',
    'Feid': 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/13/Feid_image_3.jpg/330px-Feid_image_3.jpg',
    'Future': 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/93/Future_-_Openair_Frauenfeld_2019_01_%28cropped%29.jpg/330px-Future_-_Openair_Frauenfeld_2019_01_%28cropped%29.jpg',
    'HUMBE': None,
    'Junior H': 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/05/Junior_H_%40_El_Domo_Care_-_Monterrey%2C_2022.png/330px-Junior_H_%40_El_Domo_Care_-_Monterrey%2C_2022.png',
    'J Balvin': 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/0c/J_Balvin%2C_Noisey_Meets%3B_Oct_2018.jpg/330px-J_Balvin%2C_Noisey_Meets%3B_Oct_2018.jpg',
    'Karol G': 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/cb/2023-11-16_Gala_de_los_Latin_Grammy%2C_15.jpg/330px-2023-11-16_Gala_de_los_Latin_Grammy%2C_15.jpg',
    'Latin Mafia': None,
    'Maluma': 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/9a/2023-11-16_Gala_de_los_Latin_Grammy%2C_20_%28Maluma%29.jpg/330px-2023-11-16_Gala_de_los_Latin_Grammy%2C_20_%28Maluma%29.jpg',
    'Martin Garrix': 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/74/Martin_Garrix_%40_Web_Summit_2017.jpg/330px-Martin_Garrix_%40_Web_Summit_2017.jpg',
    'Miley Cyrus': 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/52/Miley_Cyrus_Primavera19_-226_%2848986293772%29_%28cropped%29.jpg/330px-Miley_Cyrus_Primavera19_-226_%2848986293772%29_%28cropped%29.jpg',
    'Milo J': 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/0c/Milo_J_-_Buenos_Aires_3.jpg/330px-Milo_J_-_Buenos_Aires_3.jpg',
    'Myke Towers': 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/b3/Myke_Towers_in_interview_-_Tony_Dandrades_-_2021.png/330px-Myke_Towers_in_interview_-_Tony_Dandrades_-_2021.png',
    'Natanael Cano': 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/ad/Cano6_%28cropped%29.jpg/330px-Cano6_%28cropped%29.jpg',
    'Nicki Nicole': 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/eb/Nicki_Nicole_en_KEXP_%2852380006338%29_%28cropped%29.jpg/330px-Nicki_Nicole_en_KEXP_%2852380006338%29_%28cropped%29.jpg',
    'Olivia Rodrigo': 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/b7/Glasto2025-546_%28cropped%29_%282%29.jpg/330px-Glasto2025-546_%28cropped%29_%282%29.jpg',
    'Ozuna': 'https://commons.wikimedia.org/wiki/Special:FilePath/Ozuna-2019.jpg',
    'Rauw Alejandro': 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e1/2023-11-16_Gala_de_los_Latin_Grammy%2C_13_%28cropped%29_%282%29.jpg/330px-2023-11-16_Gala_de_los_Latin_Grammy%2C_13_%28cropped%29_%282%29.jpg',
    'Rosalía': 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/4e/2023-11-16_Gala_de_los_Latin_Grammy%2C_27_%28cropped%29.jpg/330px-2023-11-16_Gala_de_los_Latin_Grammy%2C_27_%28cropped%29.jpg',
    'Sabrina Carpenter': 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/61/Sabrina_Carpenter_-_O2_Arena_2025_-_086_%28cropped_2%29.jpg/330px-Sabrina_Carpenter_-_O2_Arena_2025_-_086_%28cropped_2%29.jpg',
    'Shakira': 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/b8/2023-11-16_Gala_de_los_Latin_Grammy%2C_03_%28cropped%2902.jpg/330px-2023-11-16_Gala_de_los_Latin_Grammy%2C_03_%28cropped%2902.jpg',
    'SZA': 'https://upload.wikimedia.org/wikipedia/commons/thumb/f/f4/KendrickSZASPurs230725-19_-_54683179509_%28cropped%29_%28cropped%29.jpg/330px-KendrickSZASPurs230725-19_-_54683179509_%28cropped%29_%28cropped%29.jpg',
    'Queen': 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/ec/Queen_A_Night_At_The_Opera_%281975_Elektra_publicity_photo_02%29.jpg/330px-Queen_A_Night_At_The_Opera_%281975_Elektra_publicity_photo_02%29.jpg'
})

ARTISTAS_IMAGENES.update({
    'Ariana Grande': 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/7c/Ariana_Grande_promoting_Wicked_%282024%29.jpg/330px-Ariana_Grande_promoting_Wicked_%282024%29.jpg',
    'Billie Eilish': 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c7/BillieEilishO2140725-39_-_54665577407_%28cropped%29.jpg/330px-BillieEilishO2140725-39_-_54665577407_%28cropped%29.jpg',
    'Central Cee': avatar_url('Central Cee'),
    'HUMBE': avatar_url('HUMBE'),
    'Kali Uchis': 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/cb/Kali_Uchis_Lollapalooza_2018_%2829464382318%29_%28cropped%29.jpg/330px-Kali_Uchis_Lollapalooza_2018_%2829464382318%29_%28cropped%29.jpg',
    'Kendrick Lamar': avatar_url('Kendrick Lamar'),
    'Latin Mafia': avatar_url('Latin Mafia'),
    'Manuel Turizo': avatar_url('Manuel Turizo'),
    'Mora': avatar_url('Mora'),
    'Morgan Wallen': avatar_url('Morgan Wallen'),
    'Nilo J': 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/0c/Milo_J_-_Buenos_Aires_3.jpg/330px-Milo_J_-_Buenos_Aires_3.jpg',
    'Paulo Londra': avatar_url('Paulo Londra'),
    'Peso Pluma': avatar_url('Peso Pluma'),
    'Quevedo': avatar_url('Quevedo'),
    'Rels B': avatar_url('Rels B'),
    'Tame Impala': avatar_url('Tame Impala'),
    'Wisin & Yandel': avatar_url('Wisin Yandel'),
    'Yandel': avatar_url('Yandel')
})

ALBUMES_IMAGENES = {
    'Country Pop Essentials': ARTISTAS_IMAGENES.get('Morgan Wallen'),
    'Hip Hop US Essentials': ARTISTAS_IMAGENES.get('Kendrick Lamar'),
    'HUMBE Essentials': ARTISTAS_IMAGENES.get('HUMBE'),
    'Latin Mafia Essentials': ARTISTAS_IMAGENES.get('Latin Mafia'),
    'Mora Essentials': ARTISTAS_IMAGENES.get('Mora'),
    'Nilo J Essentials': ARTISTAS_IMAGENES.get('Nilo J'),
    'Paulo Londra Essentials': ARTISTAS_IMAGENES.get('Paulo Londra'),
    'Peso Pluma Essentials': ARTISTAS_IMAGENES.get('Peso Pluma'),
    'Pop Urbano Essentials': ARTISTAS_IMAGENES.get('Manuel Turizo'),
    'Quevedo Essentials': ARTISTAS_IMAGENES.get('Quevedo'),
    'R&B Latino Essentials': ARTISTAS_IMAGENES.get('Kali Uchis'),
    'Psychedelic Pop Essentials': ARTISTAS_IMAGENES.get('Tame Impala'),
    'Reggaeton Clásico Essentials': ARTISTAS_IMAGENES.get('Wisin & Yandel'),
    'Reggaeton Clasico Essentials': ARTISTAS_IMAGENES.get('Wisin & Yandel'),
    'Rels B Essentials': ARTISTAS_IMAGENES.get('Rels B'),
    'UK Rap Essentials': ARTISTAS_IMAGENES.get('Central Cee'),
    'Yandel Essentials': ARTISTAS_IMAGENES.get('Yandel'),
    'Microdosis': ARTISTAS_IMAGENES.get('Mora'),
    'Clásicos del Ecuador': avatar_url('Clasicos Ecuador'),
    'Clasicos del Ecuador': avatar_url('Clasicos Ecuador')
}


def imagen_artista(nombre):

    return ARTISTAS_IMAGENES.get(nombre)


def imagen_album(titulo, artista):

    return ALBUMES_IMAGENES.get(titulo) or imagen_artista(artista) or avatar_url(artista)


def artista_portada(nombre):

    return {
        'nombre': nombre,
        'imagen': imagen_artista(nombre)
    }


# =========================
# HELPERS MONGODB
# =========================

def _buscar_cancion(idCancion):
    """Buscar una canción por ID en la colección de artistas."""
    pipeline = [
        {"$unwind": "$albumes"},
        {"$unwind": "$albumes.canciones"},
        {"$match": {"albumes.canciones.idCancion": idCancion}},
        {"$project": {
            "nombreArtistico": 1,
            "albumTitulo": "$albumes.titulo",
            "idAlbum": "$albumes.idAlbum",
            "cancion": "$albumes.canciones"
        }},
        {"$limit": 1}
    ]
    result = list(artistas_col.aggregate(pipeline))
    return result[0] if result else None


def _obtener_todas_canciones():
    """Obtener todas las canciones desanidadas de artistas/albumes."""
    pipeline = [
        {"$unwind": "$albumes"},
        {"$unwind": "$albumes.canciones"},
        {"$project": {
            "nombreArtistico": 1,
            "albumTitulo": "$albumes.titulo",
            "idAlbum": "$albumes.idAlbum",
            "cancion": "$albumes.canciones"
        }}
    ]
    return list(artistas_col.aggregate(pipeline))


def _siguiente_id(coleccion, campo_id):
    """Obtener el siguiente ID numérico para una colección."""
    doc = coleccion.find_one(sort=[(campo_id, -1)])
    return (doc[campo_id] + 1) if doc else 1


# =========================
# LOGIN
# =========================

def es_administrador(request):

    if 'tipoUsuario' not in request.session:
        return False

    return request.session['tipoUsuario'] == 'Administrador'


def es_gestor_o_admin(request):

    if 'tipoUsuario' not in request.session:
        return False

    return request.session['tipoUsuario'] in [
        'Administrador',
        'GestorContenido'
    ] 


def esta_logueado(request):

    return 'idUsuario' in request.session


def puede_ver_playlists(request):

    if 'tipoUsuario' not in request.session:
        return False

    return request.session['tipoUsuario'] in [
        'Administrador',
        'GestorContenido',
        'Premium'
    ]


def puede_modificar_playlist(request, idPlaylist):

    if es_gestor_o_admin(request):
        return True

    playlist = playlists_col.find_one({"idPlaylist": idPlaylist})

    if playlist is None:
        return False

    return playlist.get('creador', {}).get('idUsuario') == request.session['idUsuario']


def acceso_denegado(request):

    if 'idUsuario' not in request.session:
        return redirect('login')

    return render(request, 'home.html', {
        'error': 'Acceso denegado.'
    })
    
def login_view(request):

    if request.method == 'POST':

        email = request.POST['email']
        contrasena = request.POST['contrasena']

        usuario = usuarios_col.find_one({"email": email})

        if usuario is not None:

            # La contraseña puede estar almacenada como int o string en MongoDB
            stored_pass = str(usuario.get('contrasena', ''))

            if stored_pass == contrasena:

                if usuario.get('estado') != 'Activo':
                    return render(request, 'login.html', {
                        'error': 'El usuario está inactivo.'
                    })

                request.session['idUsuario'] = usuario['idUsuario']
                request.session['nombre'] = usuario['nombre']
                request.session['email'] = usuario['email']
                request.session['tipoUsuario'] = usuario['tipoUsuario']

                return redirect('home')

        return render(request, 'login.html', {
            'error': 'Correo o contraseña incorrectos.'
        })

    return render(request, 'login.html')


# =========================
# LOGOUT
# =========================

def logout_view(request):

    request.session.flush()

    return redirect('login')


# =========================
# HOME
# =========================

def home_view(request):

    if 'idUsuario' not in request.session:
        return redirect('login')

    mixes = [
        {
            'titulo': 'Mix diario 1',
            'descripcion': 'Bad Bunny, The Weeknd, Taylor Swift y Coldplay',
            'artistas': [
                artista_portada('Bad Bunny'),
                artista_portada('The Weeknd'),
                artista_portada('Taylor Swift'),
                artista_portada('Coldplay')
            ]
        },
        {
            'titulo': 'Mix diario 2',
            'descripcion': 'Queen, Linkin Park, Imagine Dragons y Daft Punk',
            'artistas': [
                artista_portada('Queen'),
                artista_portada('Linkin Park'),
                artista_portada('Imagine Dragons'),
                artista_portada('Daft Punk')
            ]
        },
        {
            'titulo': 'Mix diario 3',
            'descripcion': 'Taylor Swift, Beyoncé, Shakira y Bad Bunny',
            'artistas': [
                artista_portada('Taylor Swift'),
                artista_portada('Beyoncé'),
                artista_portada('Shakira'),
                artista_portada('Bad Bunny')
            ]
        },
        {
            'titulo': 'Mix diario 4',
            'descripcion': 'Coldplay, Linkin Park, Queen e Imagine Dragons',
            'artistas': [
                artista_portada('Coldplay'),
                artista_portada('Linkin Park'),
                artista_portada('Queen'),
                artista_portada('Imagine Dragons')
            ]
        },
        {
            'titulo': 'Mix diario 5',
            'descripcion': 'Daft Punk, The Weeknd, Beyoncé y Shakira',
            'artistas': [
                artista_portada('Daft Punk'),
                artista_portada('The Weeknd'),
                artista_portada('Beyoncé'),
                artista_portada('Shakira')
            ]
        }
    ]

    playlists_inicio = [
        {
            'titulo': 'Playlist 1',
            'descripcion': 'Pop global para empezar el día',
            'imagen': imagen_artista('Taylor Swift')
        },
        {
            'titulo': 'Playlist 2',
            'descripcion': 'Urbano latino y reggaetón',
            'imagen': imagen_artista('Bad Bunny')
        },
        {
            'titulo': 'Playlist 3',
            'descripcion': 'Rap y trap internacional',
            'imagen': imagen_artista('Kendrick Lamar')
        },
        {
            'titulo': 'Playlist 4',
            'descripcion': 'Rock, indie y clásicos',
            'imagen': imagen_artista('Arctic Monkeys')
        },
        {
            'titulo': 'Playlist 5',
            'descripcion': 'Electrónica y festival',
            'imagen': imagen_artista('Daft Punk')
        }
    ]

    return render(request, 'home.html', {
        'mixes': mixes,
        'playlists_inicio': playlists_inicio
    })
# =========================
# HOME
# =========================


# =========================
# CANCIONES
# =========================

def canciones_listar(request):

    if not esta_logueado(request):
        return redirect('login')

    busqueda = request.GET.get('buscar', '')
    idUsuario = request.session['idUsuario']

    # Obtener los IDs de canciones con like del usuario actual
    usuario = usuarios_col.find_one({"idUsuario": idUsuario})
    liked_ids = set()
    if usuario:
        for like in usuario.get('cancionesLike', []):
            liked_ids.add(like.get('idCancion'))

    # Obtener todas las canciones desde artistas
    canciones = []
    for artista in artistas_col.find().sort("nombreArtistico", 1):
        nombre_artista = artista.get('nombreArtistico', '')
        for album in artista.get('albumes', []):
            titulo_album = album.get('titulo', '')
            for cancion in album.get('canciones', []):
                titulo_cancion = cancion.get('titulo', '')

                # Filtrar por búsqueda
                if busqueda:
                    texto = busqueda.lower()
                    str_titulo_cancion = str(titulo_cancion or '')
                    str_titulo_album = str(titulo_album or '')
                    str_nombre_artista = str(nombre_artista or '')
                    if (texto not in str_titulo_cancion.lower() and
                        texto not in str_titulo_album.lower() and
                        texto not in str_nombre_artista.lower()):
                        continue

                try:
                    duracion = int(cancion.get('duracionSeg') or 0)
                except (ValueError, TypeError):
                    duracion = 0
                minutos = duracion // 60
                segundos = duracion % 60

                canciones.append({
                    'id': cancion.get('idCancion'),
                    'titulo': titulo_cancion,
                    'duracion': f'{minutos}:{segundos:02d}',
                    'estado': cancion.get('estadoCancion', ''),
                    'album': titulo_album,
                    'artista': nombre_artista,
                    'tiene_like': cancion.get('idCancion') in liked_ids
                })

    # Ordenar como el original: artista, album, titulo
    canciones.sort(key=lambda c: (str(c['artista'] or ''), str(c['album'] or ''), str(c['titulo'] or '')))

    return render(request, 'canciones_listar.html', {
        'canciones': canciones,
        'busqueda': busqueda
    })


def canciones_like(request, idCancion):

    if not esta_logueado(request):
        return redirect('login')

    if request.method == 'POST':

        idUsuario = request.session['idUsuario']

        # Buscar info de la canción
        resultado = _buscar_cancion(idCancion)

        if resultado:
            cancion_data = {
                'idCancion': idCancion,
                'titulo': resultado['cancion'].get('titulo', ''),
                'fechaLike': datetime.now().strftime('%Y-%m-%d %H:%M')
            }

            # Agregar like solo si no existe
            usuarios_col.update_one(
                {"idUsuario": idUsuario, "cancionesLike.idCancion": {"$ne": idCancion}},
                {"$push": {"cancionesLike": cancion_data}}
            )

    return redirect('canciones_listar')


def canciones_quitar_like(request, idCancion):

    if not esta_logueado(request):
        return redirect('login')

    if request.method == 'POST':

        idUsuario = request.session['idUsuario']

        usuarios_col.update_one(
            {"idUsuario": idUsuario},
            {"$pull": {"cancionesLike": {"idCancion": idCancion}}}
        )

    if request.POST.get('volver') == 'likes':
        return redirect('likes_listar')

    return redirect('canciones_listar')


# =========================
# ALBUMES
# =========================

def albumes_listar(request):

    if not esta_logueado(request):
        return redirect('login')

    albumes = []

    for artista in artistas_col.find():
        nombre_artista = artista.get('nombreArtistico', '')
        for album in artista.get('albumes', []):
            albumes.append({
                'id': album.get('idAlbum'),
                'titulo': album.get('titulo', ''),
                'fecha': album.get('fechaLanzamiento', ''),
                'tipo': album.get('tipo', ''),
                'artista': nombre_artista,
                'canciones': len(album.get('canciones', [])),
                'imagen': imagen_album(album.get('titulo', ''), nombre_artista)
            })

    # Ordenar por fecha descendente, luego titulo
    albumes.sort(key=lambda a: (str(a['fecha'] or ''), str(a['titulo'] or '')), reverse=True)
    # Segundo nivel de sort para titulo ascendente cuando misma fecha
    albumes.sort(key=lambda a: str(a['fecha'] or ''), reverse=True)

    return render(request, 'albumes_listar.html', {
        'albumes': albumes
    })


# =========================
# MIS LIKES
# =========================

def likes_listar(request):

    if not esta_logueado(request):
        return redirect('login')

    idUsuario = request.session['idUsuario']

    usuario = usuarios_col.find_one({"idUsuario": idUsuario})

    canciones = []

    if usuario:
        for like in usuario.get('cancionesLike', []):
            id_cancion = like.get('idCancion')

            # Buscar detalles de la canción
            resultado = _buscar_cancion(id_cancion)

            duracion = 0
            album = ''
            artista_nombre = ''

            if resultado:
                try:
                    duracion = int(resultado['cancion'].get('duracionSeg') or 0)
                except (ValueError, TypeError):
                    duracion = 0
                album = resultado.get('albumTitulo', '')
                artista_nombre = resultado.get('nombreArtistico', '')

            minutos = duracion // 60
            segundos = duracion % 60

            canciones.append({
                'id': id_cancion,
                'titulo': like.get('titulo', ''),
                'duracion': f'{minutos}:{segundos:02d}',
                'album': album,
                'artista': artista_nombre,
                'fecha': like.get('fechaLike', '')
            })

    return render(request, 'likes_listar.html', {
        'canciones': canciones
    })


# =========================
# PLAYLISTS
# =========================

def playlists_listar(request):

    if not esta_logueado(request):
        return redirect('login')

    if not puede_ver_playlists(request):
        return acceso_denegado(request)

    filtro = {}

    if request.session['tipoUsuario'] == 'Premium':
        filtro = {"creador.idUsuario": request.session['idUsuario']}

    playlists = []

    for pl in playlists_col.find(filtro):

        playlists.append({
            'id': pl.get('idPlaylist'),
            'nombre': pl.get('nombrePlaylist', ''),
            'tipo': pl.get('tipoPlaylist', ''),
            'fecha': pl.get('fechaCreacion', ''),
            'creador': pl.get('creador', {}).get('nombre', ''),
            'canciones': len(pl.get('canciones', []))
        })

    # Ordenar por fecha descendente
    playlists.sort(key=lambda p: str(p['fecha'] or ''), reverse=True)

    return render(request, 'playlists_listar.html', {
        'playlists': playlists
    })


def playlists_crear(request):

    if not esta_logueado(request):
        return redirect('login')

    if not puede_ver_playlists(request):
        return acceso_denegado(request)

    if request.method == 'POST':

        idUsuarioCreador = request.session['idUsuario']
        nombreCreador = request.session['nombre']

        if es_gestor_o_admin(request):
            idUsuarioCreador = int(request.POST['usuario'])
            # Buscar nombre del creador
            creador_doc = usuarios_col.find_one({"idUsuario": idUsuarioCreador})
            if creador_doc:
                nombreCreador = creador_doc.get('nombre', '')

        nombre = request.POST['nombre']
        tipo = request.POST['tipo']

        nuevo_id = _siguiente_id(playlists_col, 'idPlaylist')

        nueva_playlist = {
            "idPlaylist": nuevo_id,
            "nombrePlaylist": nombre,
            "tipoPlaylist": tipo,
            "fechaCreacion": datetime.now().strftime('%Y-%m-%d'),
            "creador": {
                "idUsuario": idUsuarioCreador,
                "nombre": nombreCreador
            },
            "canciones": []
        }

        playlists_col.insert_one(nueva_playlist)

        return redirect('playlists_listar')

    usuarios = []

    if es_gestor_o_admin(request):

        for u in usuarios_col.find({"estado": "Activo"}).sort("nombre", 1):

            usuarios.append({
                'id': u.get('idUsuario'),
                'nombre': u.get('nombre', ''),
                'tipo': u.get('tipoUsuario', '')
            })

    return render(request, 'playlists_form.html', {
        'usuarios': usuarios
    })


def playlists_detalle(request, idPlaylist):

    if not esta_logueado(request):
        return redirect('login')

    if not puede_ver_playlists(request):
        return acceso_denegado(request)

    pl = playlists_col.find_one({"idPlaylist": idPlaylist})

    if pl is None:
        return redirect('playlists_listar')

    creador_id = pl.get('creador', {}).get('idUsuario')

    if request.session['tipoUsuario'] == 'Premium' and creador_id != request.session['idUsuario']:
        return acceso_denegado(request)

    playlist = {
        'id': pl.get('idPlaylist'),
        'usuario_id': creador_id,
        'nombre': pl.get('nombrePlaylist', ''),
        'tipo': pl.get('tipoPlaylist', ''),
        'fecha': pl.get('fechaCreacion', ''),
        'creador': pl.get('creador', {}).get('nombre', '')
    }

    # Canciones de la playlist
    canciones = []
    canciones_ids_en_playlist = set()

    for c in pl.get('canciones', []):
        id_cancion = c.get('idCancion')
        canciones_ids_en_playlist.add(id_cancion)

        # Buscar duración de la canción
        resultado = _buscar_cancion(id_cancion)
        duracion = 0
        if resultado:
            try:
                duracion = int(resultado['cancion'].get('duracionSeg') or 0)
            except (ValueError, TypeError):
                duracion = 0

        minutos = duracion // 60
        segundos = duracion % 60

        canciones.append({
            'id': id_cancion,
            'titulo': c.get('titulo', ''),
            'duracion': f'{minutos}:{segundos:02d}',
            'album': c.get('album', ''),
            'artista': c.get('artista', ''),
            'fecha': c.get('fechaAgregado', '')
        })

    # Canciones disponibles (activas y que no estén en la playlist)
    disponibles = []

    for artista in artistas_col.find().sort("nombreArtistico", 1):
        nombre_artista = artista.get('nombreArtistico', '')
        for album in artista.get('albumes', []):
            for cancion in album.get('canciones', []):
                if (cancion.get('estadoCancion') == 'Activo' and
                    cancion.get('idCancion') not in canciones_ids_en_playlist):
                    disponibles.append({
                        'id': cancion['idCancion'],
                        'titulo': cancion['titulo'],
                        'album': album.get('titulo', ''),
                        'artista': nombre_artista
                    })

    disponibles.sort(key=lambda d: (str(d['artista'] or ''), str(d['titulo'] or '')))

    return render(request, 'playlists_detalle.html', {
        'playlist': playlist,
        'canciones': canciones,
        'disponibles': disponibles
    })


def playlists_agregar_cancion(request, idPlaylist):

    if not esta_logueado(request):
        return redirect('login')

    if not puede_ver_playlists(request):
        return acceso_denegado(request)

    if not puede_modificar_playlist(request, idPlaylist):
        return acceso_denegado(request)

    if request.method == 'POST':

        idCancion = int(request.POST['cancion'])

        # Buscar info de la canción
        resultado = _buscar_cancion(idCancion)

        if resultado:
            cancion_data = {
                'idCancion': idCancion,
                'titulo': resultado['cancion'].get('titulo', ''),
                'artista': resultado.get('nombreArtistico', ''),
                'album': resultado.get('albumTitulo', ''),
                'idUsuarioAgrego': request.session['idUsuario'],
                'fechaAgregado': datetime.now().strftime('%Y-%m-%d %H:%M')
            }

            # Agregar solo si no existe
            playlists_col.update_one(
                {"idPlaylist": idPlaylist, "canciones.idCancion": {"$ne": idCancion}},
                {"$push": {"canciones": cancion_data}}
            )

    return redirect('playlists_detalle', idPlaylist=idPlaylist)


def playlists_quitar_cancion(request, idPlaylist, idCancion):

    if not esta_logueado(request):
        return redirect('login')

    if not puede_ver_playlists(request):
        return acceso_denegado(request)

    if not puede_modificar_playlist(request, idPlaylist):
        return acceso_denegado(request)

    if request.method == 'POST':

        playlists_col.update_one(
            {"idPlaylist": idPlaylist},
            {"$pull": {"canciones": {"idCancion": idCancion}}}
        )

    return redirect('playlists_detalle', idPlaylist=idPlaylist)




# =========================
# LISTAR USUARIOS
# =========================

def usuarios_listar(request):
    if not es_administrador(request):
        return acceso_denegado(request)

    usuarios = []

    for u in usuarios_col.find().sort("idUsuario", 1):

        usuarios.append({
            'id': u.get('idUsuario'),
            'nombre': u.get('nombre', ''),
            'email': u.get('email', ''),
            'tipo': u.get('tipoUsuario', ''),
            'estado': u.get('estado', '')
        })

    return render(request, 'usuarios_listar.html', {
        'usuarios': usuarios
    })


# =========================
# CREAR USUARIO
# =========================

def usuarios_crear(request):
    
    if not es_administrador(request):
        return acceso_denegado(request)

    if request.method == 'POST':

        nombre = request.POST['nombre']
        email = request.POST['email']
        contrasena = request.POST['contrasena']
        tipo = request.POST['tipo']

        nuevo_id = _siguiente_id(usuarios_col, 'idUsuario')

        nuevo_usuario = {
            "idUsuario": nuevo_id,
            "nombre": nombre,
            "email": email,
            "contrasena": contrasena,
            "tipoUsuario": tipo,
            "estado": "Activo",
            "suscripciones": [],
            "artistasSeguidos": [],
            "cancionesLike": []
        }

        usuarios_col.insert_one(nuevo_usuario)

        return redirect('usuarios_listar')

    return render(request, 'usuarios_form.html')


# =========================
# EDITAR USUARIO
# =========================

def usuarios_editar(request, idUsuario):
    if not es_administrador(request):
        return acceso_denegado(request)

    if request.method == 'POST':

        nombre = request.POST['nombre']
        email = request.POST['email']
        contrasena = request.POST['contrasena']
        tipo = request.POST['tipo']
        estado = request.POST['estado']

        usuarios_col.update_one(
            {"idUsuario": idUsuario},
            {"$set": {
                "nombre": nombre,
                "email": email,
                "contrasena": contrasena,
                "tipoUsuario": tipo,
                "estado": estado
            }}
        )

        return redirect('usuarios_listar')

    u = usuarios_col.find_one({"idUsuario": idUsuario})

    usuario = {
        'id': u.get('idUsuario'),
        'nombre': u.get('nombre', ''),
        'email': u.get('email', ''),
        'contrasena': u.get('contrasena', ''),
        'tipo': u.get('tipoUsuario', ''),
        'estado': u.get('estado', '')
    }

    return render(request, 'usuarios_form.html', {
        'usuario': usuario
    })


# =========================
# ELIMINAR USUARIO
# =========================

def usuarios_eliminar(request, idUsuario):
    if not es_administrador(request):
        return acceso_denegado(request)

    usuarios_col.delete_one({"idUsuario": idUsuario})

    return redirect('usuarios_listar')

# =========================
# LISTAR ARTISTAS
# =========================

def artistas_listar(request):
    if not es_gestor_o_admin(request):
        return acceso_denegado(request)

    artistas = []

    for a in artistas_col.find().sort("idArtista", 1):

        disc = a.get('discografica', {})

        artistas.append({
            'id': a.get('idArtista'),
            'nombre': a.get('nombreArtistico', ''),
            'pais': a.get('pais', ''),
            'estado': a.get('estadoArtista', ''),
            'discografica': disc.get('nombreDisquera', '') if disc else ''
        })

    return render(request, 'artistas_listar.html', {
        'artistas': artistas
    })


# =========================
# CREAR ARTISTA
# =========================

def artistas_crear(request):
    if not es_gestor_o_admin(request):
        return acceso_denegado(request)

    # Obtener discográficas únicas de los artistas existentes
    pipeline = [
        {"$match": {"discografica": {"$exists": True, "$ne": None}}},
        {"$group": {
            "_id": "$discografica.idDiscografica",
            "nombre": {"$first": "$discografica.nombreDisquera"},
            "pais": {"$first": "$discografica.paisDisquera"}
        }},
        {"$sort": {"nombre": 1}}
    ]

    discograficas = []
    for doc in artistas_col.aggregate(pipeline):
        discograficas.append({
            'id': doc['_id'],
            'nombre': doc.get('nombre', '')
        })

    if request.method == 'POST':

        nombre = request.POST['nombre']
        biografia = request.POST['biografia']
        pais = request.POST['pais']
        estado = request.POST['estado']
        disc_id = int(request.POST['discografica'])

        # Buscar info de la discográfica
        disc_doc = artistas_col.find_one(
            {"discografica.idDiscografica": disc_id},
            {"discografica": 1}
        )
        discografica_data = disc_doc.get('discografica', {}) if disc_doc else {"idDiscografica": disc_id}

        nuevo_id = _siguiente_id(artistas_col, 'idArtista')

        nuevo_artista = {
            "idArtista": nuevo_id,
            "nombreArtistico": nombre,
            "biografia": biografia,
            "pais": pais,
            "estadoArtista": estado,
            "discografica": discografica_data,
            "albumes": []
        }

        artistas_col.insert_one(nuevo_artista)

        return redirect('artistas_listar')

    return render(request, 'artistas_form.html', {
        'discograficas': discograficas
    })


# =========================
# EDITAR ARTISTA
# =========================

def artistas_editar(request, idArtista):
    if not es_gestor_o_admin(request):
        return acceso_denegado(request)

    # Obtener discográficas únicas
    pipeline = [
        {"$match": {"discografica": {"$exists": True, "$ne": None}}},
        {"$group": {
            "_id": "$discografica.idDiscografica",
            "nombre": {"$first": "$discografica.nombreDisquera"},
            "pais": {"$first": "$discografica.paisDisquera"}
        }},
        {"$sort": {"nombre": 1}}
    ]

    discograficas = []
    for doc in artistas_col.aggregate(pipeline):
        discograficas.append({
            'id': doc['_id'],
            'nombre': doc.get('nombre', '')
        })

    if request.method == 'POST':

        nombre = request.POST['nombre']
        biografia = request.POST['biografia']
        pais = request.POST['pais']
        estado = request.POST['estado']
        disc_id = int(request.POST['discografica'])

        # Buscar info de la discográfica
        disc_doc = artistas_col.find_one(
            {"discografica.idDiscografica": disc_id},
            {"discografica": 1}
        )
        discografica_data = disc_doc.get('discografica', {}) if disc_doc else {"idDiscografica": disc_id}

        artistas_col.update_one(
            {"idArtista": idArtista},
            {"$set": {
                "nombreArtistico": nombre,
                "biografia": biografia,
                "pais": pais,
                "estadoArtista": estado,
                "discografica": discografica_data
            }}
        )

        return redirect('artistas_listar')

    a = artistas_col.find_one({"idArtista": idArtista})

    artista = {
        'id': a.get('idArtista'),
        'nombre': a.get('nombreArtistico', ''),
        'biografia': a.get('biografia', ''),
        'pais': a.get('pais', ''),
        'estado': a.get('estadoArtista', ''),
        'discografica': a.get('discografica', {}).get('idDiscografica') if a.get('discografica') else None
    }

    return render(request, 'artistas_form.html', {
        'artista': artista,
        'discograficas': discograficas
    })


# =========================
# ELIMINAR ARTISTA
# =========================

def artistas_eliminar(request, idArtista):
    if not es_gestor_o_admin(request):
        return acceso_denegado(request)

    artistas_col.delete_one({"idArtista": idArtista})

    return redirect('artistas_listar')


# =========================
# RUTAS ADMIN PENDIENTES
# =========================

def albumes_admin(request):
    if not es_gestor_o_admin(request):
        return acceso_denegado(request)

    albumes = []

    for artista in artistas_col.find():
        nombre_artista = artista.get('nombreArtistico', '')
        for album in artista.get('albumes', []):
            albumes.append({
                'id': album.get('idAlbum'),
                'titulo': album.get('titulo', ''),
                'fecha': album.get('fechaLanzamiento', ''),
                'tipo': album.get('tipo', ''),
                'artista': nombre_artista,
                'canciones': len(album.get('canciones', [])),
                'imagen': imagen_album(album.get('titulo', ''), nombre_artista)
            })

    # Ordenar por idAlbum descendente
    albumes.sort(key=lambda a: int(a.get('id') or 0), reverse=True)

    return render(request, 'albumes_admin_listar.html', {
        'albumes': albumes
    })


def canciones_admin(request):
    if not es_gestor_o_admin(request):
        return acceso_denegado(request)

    canciones = []

    for artista in artistas_col.find():
        nombre_artista = artista.get('nombreArtistico', '')
        for album in artista.get('albumes', []):
            titulo_album = album.get('titulo', '')
            for cancion in album.get('canciones', []):
                try:
                    duracion = int(cancion.get('duracionSeg') or 0)
                except (ValueError, TypeError):
                    duracion = 0
                minutos = duracion // 60
                segundos = duracion % 60

                canciones.append({
                    'id': cancion.get('idCancion'),
                    'titulo': cancion.get('titulo', ''),
                    'duracion': f'{minutos}:{segundos:02d}',
                    'estado': cancion.get('estadoCancion', ''),
                    'album': titulo_album,
                    'artista': nombre_artista
                })

    # Ordenar por idCancion descendente
    canciones.sort(key=lambda c: int(c.get('id') or 0), reverse=True)

    return render(request, 'canciones_admin_listar.html', {
        'canciones': canciones
    })


def reportes(request):
    if not es_gestor_o_admin(request):
        return acceso_denegado(request)

    # --- Totales simples ---
    total_usuarios = usuarios_col.count_documents({})
    usuarios_activos = usuarios_col.count_documents({"estado": "Activo"})
    usuarios_inactivos = usuarios_col.count_documents({"estado": {"$ne": "Activo"}})
    total_artistas = artistas_col.count_documents({})
    total_playlists = playlists_col.count_documents({})

    # Total álbumes
    pipeline_albumes = [
        {"$project": {"count": {"$size": {"$ifNull": ["$albumes", []]}}}},
        {"$group": {"_id": None, "total": {"$sum": "$count"}}}
    ]
    result = list(artistas_col.aggregate(pipeline_albumes))
    total_albumes = result[0]["total"] if result else 0

    # Total canciones
    pipeline_canciones = [
        {"$unwind": {"path": "$albumes", "preserveNullAndEmptyArrays": True}},
        {"$project": {"count": {"$size": {"$ifNull": ["$albumes.canciones", []]}}}},
        {"$group": {"_id": None, "total": {"$sum": "$count"}}}
    ]
    result = list(artistas_col.aggregate(pipeline_canciones))
    total_canciones = result[0]["total"] if result else 0

    # Total likes
    pipeline_likes = [
        {"$project": {"count": {"$size": {"$ifNull": ["$cancionesLike", []]}}}},
        {"$group": {"_id": None, "total": {"$sum": "$count"}}}
    ]
    result = list(usuarios_col.aggregate(pipeline_likes))
    total_likes = result[0]["total"] if result else 0

    # --- Usuarios por tipo ---
    pipeline = [
        {"$group": {"_id": "$tipoUsuario", "total": {"$sum": 1}}},
        {"$sort": {"total": -1}}
    ]
    usuarios_por_tipo = [
        {"tipo": doc["_id"], "total": doc["total"]}
        for doc in usuarios_col.aggregate(pipeline)
    ]

    # --- Usuarios por estado ---
    pipeline = [
        {"$group": {"_id": "$estado", "total": {"$sum": 1}}},
        {"$sort": {"total": -1}}
    ]
    usuarios_por_estado = [
        {"estado": doc["_id"], "total": doc["total"]}
        for doc in usuarios_col.aggregate(pipeline)
    ]

    # --- Top 10 canciones por likes ---
    # Contar likes por canción desde todos los usuarios
    pipeline = [
        {"$unwind": {"path": "$cancionesLike", "preserveNullAndEmptyArrays": False}},
        {"$group": {
            "_id": "$cancionesLike.idCancion",
            "titulo": {"$first": "$cancionesLike.titulo"},
            "totalLikes": {"$sum": 1}
        }},
        {"$sort": {"totalLikes": -1, "titulo": 1}},
        {"$limit": 10}
    ]
    likes_por_cancion = list(usuarios_col.aggregate(pipeline))

    canciones_top = []
    for doc in likes_por_cancion:
        resultado = _buscar_cancion(doc["_id"])
        canciones_top.append({
            'titulo': doc.get('titulo', ''),
            'artista': resultado.get('nombreArtistico', '') if resultado else '',
            'album': resultado.get('albumTitulo', '') if resultado else '',
            'likes': doc['totalLikes']
        })

    # --- Top 10 playlists por canciones ---
    pipeline = [
        {"$project": {
            "nombre": "$nombrePlaylist",
            "tipo": "$tipoPlaylist",
            "creador": "$creador.nombre",
            "totalCanciones": {"$size": {"$ifNull": ["$canciones", []]}}
        }},
        {"$sort": {"totalCanciones": -1, "nombre": 1}},
        {"$limit": 10}
    ]
    playlists_top = [
        {"nombre": doc["nombre"], "tipo": doc["tipo"],
         "creador": doc["creador"], "canciones": doc["totalCanciones"]}
        for doc in playlists_col.aggregate(pipeline)
    ]

    # --- Top 10 artistas por canciones ---
    pipeline = [
        {"$addFields": {
            "totalCanciones": {
                "$reduce": {
                    "input": {"$ifNull": ["$albumes", []]},
                    "initialValue": 0,
                    "in": {"$add": ["$$value", {"$size": {"$ifNull": ["$$this.canciones", []]}}]}
                }
            },
            "totalAlbumes": {"$size": {"$ifNull": ["$albumes", []]}}
        }},
        {"$project": {
            "nombre": "$nombreArtistico",
            "totalCanciones": 1,
            "totalAlbumes": 1
        }},
        {"$sort": {"totalCanciones": -1, "nombre": 1}},
        {"$limit": 10}
    ]
    artistas_top = [
        {"nombre": doc["nombre"], "canciones": doc["totalCanciones"],
         "albumes": doc["totalAlbumes"]}
        for doc in artistas_col.aggregate(pipeline)
    ]

    # --- Top 10 usuarios por likes ---
    pipeline = [
        {"$project": {
            "nombre": 1,
            "email": 1,
            "tipoUsuario": 1,
            "totalLikes": {"$size": {"$ifNull": ["$cancionesLike", []]}}
        }},
        {"$sort": {"totalLikes": -1, "nombre": 1}},
        {"$limit": 10}
    ]
    usuarios_likes = [
        {"nombre": doc["nombre"], "email": doc["email"],
         "tipo": doc["tipoUsuario"], "likes": doc["totalLikes"]}
        for doc in usuarios_col.aggregate(pipeline)
    ]

    # --- Top 10 usuarios por playlists ---
    # Contar playlists por usuario
    pipeline_pl = [
        {"$group": {"_id": "$creador.idUsuario", "total": {"$sum": 1}}}
    ]
    playlist_counts = {}
    for doc in playlists_col.aggregate(pipeline_pl):
        playlist_counts[doc["_id"]] = doc["total"]

    usuarios_playlists = []
    for u in usuarios_col.find():
        count = playlist_counts.get(u["idUsuario"], 0)
        usuarios_playlists.append({
            'nombre': u.get('nombre', ''),
            'email': u.get('email', ''),
            'tipo': u.get('tipoUsuario', ''),
            'playlists': count
        })

    usuarios_playlists.sort(key=lambda x: (-x['playlists'], str(x['nombre'] or '')))
    usuarios_playlists = usuarios_playlists[:10]

    # --- Usuarios desconectados (inactivos) ---
    usuarios_desconectados = []
    for u in usuarios_col.find({"estado": {"$ne": "Activo"}}).sort("idUsuario", -1).limit(12):
        usuarios_desconectados.append({
            'id': u.get('idUsuario'),
            'nombre': u.get('nombre', ''),
            'email': u.get('email', ''),
            'tipo': u.get('tipoUsuario', ''),
            'estado': u.get('estado', '')
        })

    return render(request, 'reportes.html', {
        'total_usuarios': total_usuarios,
        'usuarios_activos': usuarios_activos,
        'usuarios_inactivos': usuarios_inactivos,
        'total_artistas': total_artistas,
        'total_albumes': total_albumes,
        'total_canciones': total_canciones,
        'total_playlists': total_playlists,
        'total_likes': total_likes,
        'usuarios_por_tipo': usuarios_por_tipo,
        'usuarios_por_estado': usuarios_por_estado,
        'canciones_top': canciones_top,
        'playlists_top': playlists_top,
        'artistas_top': artistas_top,
        'usuarios_likes': usuarios_likes,
        'usuarios_playlists': usuarios_playlists,
        'usuarios_desconectados': usuarios_desconectados
    })
