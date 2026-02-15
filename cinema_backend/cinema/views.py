from bson import ObjectId
from rest_framework import viewsets, status
from rest_framework.response import Response
from rest_framework.permissions import AllowAny, IsAuthenticated # Agregamos imports
from .models import Show, Reservation
from .serializers import ReservationEventSerializer, ShowSerializer, ReservationSerializer
from rest_framework.decorators import api_view, permission_classes
from .mongo_service import registrar_evento_mongo, db_mongo

class ShowViewSet(viewsets.ModelViewSet):
    queryset = Show.objects.all()
    permission_classes = [AllowAny] 
    serializer_class = ShowSerializer

class ReservationViewSet(viewsets.ModelViewSet):
    queryset = Reservation.objects.all()
    permission_classes = [AllowAny] 
    serializer_class = ReservationSerializer

    def perform_create(self, serializer):
        # 1. Guardar en Postgres
        instance = serializer.save()
        
        # 2. Preparar datos para Mongo según los campos solicitados
        event_data = {
            "reservation_id": instance.id,
            "event_type": "CREATED",
            "source": "WEB",
            "note": f"Nueva reserva para {instance.customer_name}"
        }
        
        # 3. Validar con el Serializer plano (Estilo del Profe)
        mongo_ser = ReservationEventSerializer(data=event_data)
        if mongo_ser.is_valid():
            registrar_evento_mongo(mongo_ser.validated_data)

@api_view(['GET', 'POST'])
@permission_classes([AllowAny])
def movie_catalog_list(request):
    if request.method == 'GET':
        movies = list(db_mongo.movie_catalog.find())
        for movie in movies:
            movie['_id'] = str(movie['_id'])
        return Response(movies)

    elif request.method == 'POST':
        # Insertar nueva película en Mongo
        result = db_mongo.movie_catalog.insert_one(request.data)
        return Response({"id": str(result.inserted_id)}, status=status.HTTP_201_CREATED)

@api_view(['GET', 'PUT', 'DELETE'])
@permission_classes([AllowAny])
def movie_catalog_detail(request, pk):
    try:
        obj_id = ObjectId(pk)
    except:
        return Response({"error": "ID no válido"}, status=status.HTTP_400_BAD_REQUEST)

    if request.method == 'GET':
        movie = db_mongo.movie_catalog.find_one({"_id": obj_id})
        if movie:
            movie['_id'] = str(movie['_id'])
            return Response(movie)
        return Response(status=status.HTTP_404_NOT_FOUND)

    elif request.method == 'PUT':
        # Actualizar en Mongo
        db_mongo.movie_catalog.update_one({"_id": obj_id}, {"$set": request.data})
        return Response({"message": "Actualizado correctamente"})

    elif request.method == 'DELETE':
        # Eliminar de Mongo
        db_mongo.movie_catalog.delete_one({"_id": obj_id})
        return Response(status=status.HTTP_204_NO_CONTENT)
    
@api_view(['GET', 'POST'])
@permission_classes([AllowAny])
def reservation_events_list(request):
    if request.method == 'GET':
        # Listar todos los eventos (Punto 5 de la lista)
        events = list(db_mongo.reservation_events.find().sort("timestamp", -1))
        for event in events:
            event['_id'] = str(event['_id'])
        return Response(events)

    elif request.method == 'POST':
        # Crear un evento manual (si fuera necesario)
        result = db_mongo.reservation_events.insert_one(request.data)
        return Response({"id": str(result.inserted_id)}, status=status.HTTP_201_CREATED)

@api_view(['GET', 'PUT', 'DELETE'])
@permission_classes([AllowAny])
def reservation_events_detail(request, pk):
    try:
        obj_id = ObjectId(pk)
    except:
        return Response({"error": "ID de Mongo no válido"}, status=status.HTTP_400_BAD_REQUEST)

    if request.method == 'GET':
        event = db_mongo.reservation_events.find_one({"_id": obj_id})
        if event:
            event['_id'] = str(event['_id'])
            return Response(event)
        return Response(status=status.HTTP_404_NOT_FOUND)

    elif request.method == 'PUT':
        # Actualizar un log (ej. para corregir una nota)
        db_mongo.reservation_events.update_one({"_id": obj_id}, {"$set": request.data})
        return Response({"message": "Evento actualizado"})

    elif request.method == 'DELETE':
        # Borrar un log
        db_mongo.reservation_events.delete_one({"_id": obj_id})
        return Response(status=status.HTTP_204_NO_CONTENT)
            