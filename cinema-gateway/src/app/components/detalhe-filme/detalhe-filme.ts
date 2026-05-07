import { Component, OnInit, signal } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { FilmeService } from '../../services/filme';
import { DecimalPipe } from '@angular/common';

@Component({
  selector: 'app-detalhe-filme',
  standalone: true,
  imports: [DecimalPipe],
  templateUrl: './detalhe-filme.html'
})
export class DetalheFilmeComponent implements OnInit {
  filme = signal<any>(null);
  carregando = signal(true);

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private filmeService: FilmeService
  ) { }

  ngOnInit() {
    // HATEOAS: tenta pegar o link que veio do _links.self via router state
    const nav = this.router.getCurrentNavigation();
    const selfLink = nav?.extras?.state?.['selfLink'];

    if (selfLink) {
      // Usa o link diretamente da API
      this.filmeService.detalheFilmePorLink(selfLink).subscribe({
        next: (resultado: any) => {
          this.filme.set(resultado);
          this.carregando.set(false);
        },
        error: () => this.carregando.set(false)
      });
    } else {
      // Fallback: se acessou a URL diretamente (ex: F5), reconstrói o link
      const id = this.route.snapshot.paramMap.get('id');
      const fallbackUrl = `http://localhost:8000/gateway/filmes/${id}/`;
      this.filmeService.detalheFilmePorLink(fallbackUrl).subscribe({
        next: (resultado: any) => {
          this.filme.set(resultado);
          this.carregando.set(false);
        },
        error: () => this.carregando.set(false)
      });
    }
  }

  voltar() {
    // HATEOAS: usa o _links.busca da resposta para saber onde voltar
    const buscaLink = this.filme()?._links?.busca;
    if (buscaLink) {
      this.router.navigate(['/']);
    } else {
      this.router.navigate(['/']);
    }
  }
}