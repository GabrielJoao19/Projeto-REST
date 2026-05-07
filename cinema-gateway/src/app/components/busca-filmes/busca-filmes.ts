import { Component, signal } from '@angular/core';
import { FilmeService } from '../../services/filme';
import { CardFilmeComponent } from '../card-filme/card-filme';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-busca-filmes',
  standalone: true,
  imports: [CardFilmeComponent, FormsModule],
  templateUrl: './busca-filmes.html'
})
export class BuscaFilmesComponent {
  query = '';
  filmes = signal<any[]>([]);
  carregando = signal(false);
  buscou = signal(false);

  constructor(private filmeService: FilmeService) { }

  buscar() {
    if (!this.query.trim()) return;
    this.carregando.set(true);
    this.buscou.set(true);

    this.filmeService.buscarFilmes(this.query).subscribe({
      next: (resultado: any) => {
        this.filmes.set(resultado);
        this.carregando.set(false);
      },
      error: (err: any) => {
        this.carregando.set(false);
      }
    });
  }
}