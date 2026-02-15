from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import ShowViewSet, ReservationViewSet, movie_catalog_detail, movie_catalog_list, reservation_events_detail, reservation_events_list

router = DefaultRouter()
router.register(r'shows', ShowViewSet)
router.register(r'reservations', ReservationViewSet)

urlpatterns = [
    path('', include(router.urls)),
    path('movie-catalog/', movie_catalog_list),
    path('movie-catalog/<str:pk>/', movie_catalog_detail),
    path('reservation-events/', reservation_events_list),
    path('reservation-events/<str:pk>/', reservation_events_detail),
]
urlpatterns += router.urls
