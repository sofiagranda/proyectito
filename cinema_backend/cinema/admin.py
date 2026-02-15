from django.contrib import admin
from .models import Show, Reservation # Trae tus modelos

@admin.register(Show)
class ShowAdmin(admin.ModelAdmin):
    list_display = ('movie_title', 'room', 'price', 'available_seats')

@admin.register(Reservation)
class ReservationAdmin(admin.ModelAdmin):
    list_display = ('customer_name', 'show', 'seats', 'status', 'created_at')