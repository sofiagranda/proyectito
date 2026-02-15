import pymongo
from datetime import datetime
from django.conf import settings
from bson.int64 import Int64

client = pymongo.MongoClient("mongodb://127.0.0.1:27017/")
db_mongo = client["cinema_logs"]

def registrar_evento_mongo(data):
    """Inserta en la colección reservation_events"""
    try:
        collection = db_mongo["reservation_events"]
        
        # Aseguramos que reservation_id sea compatible con BSON
        data['reservation_id'] = Int64(data['reservation_id'])
        
        # CAMBIO: Usamos 'timestamp' para que coincida con el .sort() de views.py
        data['timestamp'] = datetime.utcnow()
        
        collection.insert_one(data)
        print("✅ Evento registrado en Mongo")
    except Exception as e:
        print(f"❌ Error en Evento Mongo: {e}")

def actualizar_catalogo_mongo(data):
    """Inserta en la colección movie_catalog"""
    try:
        collection = db_mongo["movie_catalog"]
        
        # Opcional: añadir fecha de creación al catálogo
        data['updated_at'] = datetime.utcnow()
        
        collection.insert_one(data)
        print("✅ Película agregada al catálogo Mongo")
    except Exception as e:
        print(f"❌ Error en Catálogo Mongo: {e}")