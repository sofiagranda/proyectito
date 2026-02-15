from django.db import models

class Show(models.Model):
    movie_title = models.CharField(max_length=120)
    room = models.CharField(max_length=20)
    price = models.DecimalField(max_digits=10, decimal_places=2)
    available_seats = models.IntegerField()

class Reservation(models.Model):
    show = models.ForeignKey(Show, on_delete=models.CASCADE)
    customer_name = models.CharField(max_length=120)
    seats = models.IntegerField()
    status = models.CharField(max_length=20, default='RESERVED') 
    created_at = models.DateTimeField(auto_now_add=True)