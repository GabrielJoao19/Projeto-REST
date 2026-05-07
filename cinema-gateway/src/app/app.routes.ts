import { Routes } from '@angular/router';
import { BuscaFilmesComponent } from './components/busca-filmes/busca-filmes';
import { DetalheFilmeComponent } from './components/detalhe-filme/detalhe-filme';

export const routes: Routes = [
    { path: '', component: BuscaFilmesComponent },
    { path: 'filme/:id', component: DetalheFilmeComponent },
    { path: '**', redirectTo: '' }
];