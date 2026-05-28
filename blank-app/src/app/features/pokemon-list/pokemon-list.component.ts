import { Component, inject, OnInit, DestroyRef, signal, computed } from '@angular/core';
import { PokeapiService } from '../../core/services/pokeapi.service';
import { finalize } from 'rxjs';
import { TeamService } from '../../core/services/team.service';
import { RouterLink } from '@angular/router';
import { PokemonCardComponent } from './pokemon-card/pokemon-card.component';
import { LoaderComponent } from '../../shared/components/loader/loader.component';
import { SearchBarComponent } from '../../shared/components/search-bar/search-bar.component';
import { Pokemon } from '../../core/models/pokemon-list.model';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-pokemon-list',
  standalone: true,
  imports: [PokemonCardComponent, LoaderComponent, SearchBarComponent,RouterLink],
  templateUrl: './pokemon-list.component.html',
  styleUrl: './pokemon-list.component.scss',
})
export class PokemonListComponent implements OnInit {
  private pokeapiService = inject(PokeapiService);
  private destroyRef = inject(DestroyRef);
  private teamService = inject(TeamService);
  teamSize = computed(() => this.teamService.team().length);

  // États
  allPokemon = signal<Pokemon[]>([]);
  searchTerm = signal<string>('');
  isLoading = signal<boolean>(true);

  // Filtrage réactif de la recherche
  filteredList = computed(() => {
    return this.allPokemon().filter((p) => p.name.includes(this.searchTerm()));
  });

  ngOnInit(): void {
    this.pokeapiService
      .getPokemonList(251)
      .pipe(
        finalize(() => this.isLoading.set(false)), // On désactive le loader une fois les données chargées ou en cas d'erreur
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe((data) => this.allPokemon.set(data));
  }

  // Méthode appelée par l'Output du SearchBarComponent
  onSearch(term: string) {
    this.searchTerm.set(term.toLocaleLowerCase());
  }
}
