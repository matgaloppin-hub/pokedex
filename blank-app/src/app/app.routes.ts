import { Routes } from '@angular/router';
import { PokemonListComponent } from './features/pokemon-list/pokemon-list.component';

export const routes: Routes = [
  {
    path: '',
    component: PokemonListComponent,
  },
  {
    path: 'pokemon/:id',
    loadComponent: () =>
      import('./features/pokemon-detail/pokemon-detail.component')
        .then(m => m.PokemonDetailComponent),
    children: [
      { path: '', redirectTo: 'about', pathMatch: 'full' },
      {
        path: 'about',
        loadComponent: () =>
          import('./features/pokemon-detail/about/pokemon-about.component')
            .then(m => m.PokemonAboutComponent),
      },
      {
        path: 'stats',
        loadComponent: () =>
          import('./features/pokemon-detail/stats/pokemon-stats.component')
            .then(m => m.PokemonStatsComponent),
      },
    ],
  },
  {
    path: 'team',
    loadComponent: () =>
      import('./features/team/team.component')
        .then(m => m.TeamComponent),
  },
  { path: '**', redirectTo: '' },
];