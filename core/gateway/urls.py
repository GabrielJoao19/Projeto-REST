from django.urls import path
from . import views

urlpatterns = [
    path('filmes/', views.BuscarFilmesView.as_view()),
    path('filmes/<int:filme_id>/', views.DetalheFilmeView.as_view()),
]