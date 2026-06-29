import os
from pymongo import MongoClient
from dotenv import load_dotenv

load_dotenv()

MONGODB_URI = os.getenv('MONGODB_URI', 'mongodb://localhost:27017/')
DB_NAME = 'ProyectoIntegrador'

client = MongoClient(MONGODB_URI)
db = client[DB_NAME]

usuarios_col = db['Usuarios']
artistas_col = db['Artistas']
playlists_col = db['Playlists']
reproducciones_col = db['Reproducciones']
