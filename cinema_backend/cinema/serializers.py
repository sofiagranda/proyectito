from rest_framework import serializers
from .models import Show, Reservation

class ShowSerializer(serializers.ModelSerializer):
    class Meta:
        model = Show
        fields = '__all__'

class ReservationSerializer(serializers.ModelSerializer):
    class Meta:
        model = Reservation
        fields = '__all__'


class MovieCatalogSerializer(serializers.Serializer):
    # Estructura para la colección movie_catalog
    movie_title = serializers.CharField(max_length=200)
    genre = serializers.CharField(max_length=100)
    duration_min = serializers.IntegerField()
    rating = serializers.CharField(max_length=10)
    is_active = serializers.BooleanField(default=True)

class ReservationEventSerializer(serializers.Serializer):
    # Estructura para la colección reservation_events
    reservation_id = serializers.IntegerField() # Se guardará como Long en Mongo
    event_type = serializers.ChoiceField(choices=['CREATED', 'CONFIRMED', 'CANCELLED', 'CHECKED_IN'])
    source = serializers.ChoiceField(choices=['WEB', 'MOBILE', 'SYSTEM'], default='WEB')
    note = serializers.CharField(required=False, allow_blank=True)
    created_at = serializers.DateTimeField(required=False)