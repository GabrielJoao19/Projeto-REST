import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class FilmeService {
  private buscaUrl = 'http://localhost:8000/gateway/filmes/';

  constructor(private http: HttpClient) { }

  buscarFilmes(query: string): Observable<any> {
    return this.http.get(`${this.buscaUrl}?q=${query}`);
  }

  // HATEOAS: recebe a URL diretamente do _links.self
  detalheFilmePorLink(url: string): Observable<any> {
    return this.http.get(url);
  }
}