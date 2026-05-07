import { Component, Input } from '@angular/core';
import { Router } from '@angular/router';
import { DecimalPipe } from '@angular/common';

@Component({
  selector: 'app-card-filme',
  standalone: true,
  imports: [DecimalPipe],
  templateUrl: './card-filme.html'
})
export class CardFilmeComponent {
  @Input({ required: true }) filme: any;

  constructor(private router: Router) { }

  verDetalhe() {
    // HATEOAS: usa o _links.self que veio da API, sem montar URL manualmente
    const selfLink: string = this.filme._links?.self;
    if (selfLink) {
      // Extrai o ID do link para navegar pela rota Angular
      const id = selfLink.split('/').filter(Boolean).pop();
      this.router.navigate(['/filme', id], { state: { selfLink } });
    }
  }
}