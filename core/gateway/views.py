from django.shortcuts import render

# Create your views here.
import requests
from django.conf import settings
from rest_framework.views import APIView
from rest_framework.response import Response

class BuscarFilmesView(APIView):
    def get(self, request):
        query = request.query_params.get('q', '')

        response = requests.get(
            f"{settings.TMDB_BASE_URL}/search/movie",
            params={
                'api_key': settings.TMDB_API_KEY,
                'query': query,
                'language': 'pt-BR'
            }
        )

        filmes = response.json().get('results', [])

        resultado = []
        for filme in filmes:
            resultado.append({
                'id': filme['id'],
                'titulo': filme['title'],
                'ano': filme.get('release_date', '')[:4],
                'poster': f"https://image.tmdb.org/t/p/w500{filme.get('poster_path')}",
                'avaliacao': filme.get('vote_average'),
                '_links': {
                    'self': request.build_absolute_uri(f'/gateway/filmes/{filme["id"]}/'),
                }
            })

        return Response(resultado)


class DetalheFilmeView(APIView):
    def get(self, request, filme_id):

        tmdb_response = requests.get(
            f"{settings.TMDB_BASE_URL}/movie/{filme_id}",
            params={
                'api_key': settings.TMDB_API_KEY,
                'language': 'pt-BR'
            }
        )
        tmdb = tmdb_response.json()

        omdb_response = requests.get(
            settings.OMDB_BASE_URL,
            params={
                'apikey': settings.OMDB_API_KEY,
                't': tmdb.get('title'),
                'y': tmdb.get('release_date', '')[:4]
            }
        )
        omdb = omdb_response.json()

        resultado = {
            'id': tmdb['id'],
            'titulo': tmdb['title'],
            'sinopse': tmdb.get('overview'),
            'ano': tmdb.get('release_date', '')[:4],
            'duracao': tmdb.get('runtime'),
            'generos': [g['name'] for g in tmdb.get('genres', [])],
            'poster': f"https://image.tmdb.org/t/p/w500{tmdb.get('poster_path')}",
            'avaliacao_tmdb': tmdb.get('vote_average'),
            'avaliacao_imdb': omdb.get('imdbRating'),
            'avaliacao_rotten': next(
                (r['Value'] for r in omdb.get('Ratings', []) if r['Source'] == 'Rotten Tomatoes'),
                None
            ),
            '_links': {
                'self': request.build_absolute_uri(f'/gateway/filmes/{filme_id}/'),
                'busca': request.build_absolute_uri('/gateway/filmes/'),
            }
        }

        return Response(resultado)