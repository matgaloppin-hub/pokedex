import { Component, inject, OnInit, signal, DestroyRef } from '@angular/core';
import { ActivatedRoute, RouterLink, RouterOutlet } from '@angular/router';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { switchMap } from 'rxjs';
import { PokeapiService } from '../../core/services/pokeapi.service';
import { TeamService } from '../../core/services/team.service';
import { PokemonDetail } from '../../core/models/pokemon-detail.model';
import { LoaderComponent } from '../../shared/components/loader/loader.component';
import { TypeColorPipe } from '../../shared/pipes/type-color.pipe';
import { NotificationComponent } from '../../shared/components/notification/notification.component';


@Component({
  selector: 'app-pokemon-detail',
  standalone: true,
  imports: [RouterOutlet, RouterLink, LoaderComponent, TypeColorPipe, NotificationComponent],
  templateUrl: './pokemon-detail.component.html',
  styleUrl: './pokemon-detail.component.scss',
})
export class PokemonDetailComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private pokeapiService = inject(PokeapiService);
  private teamService = inject(TeamService);
  private destroyRef = inject(DestroyRef);

  pokemon = signal<PokemonDetail | null>(null);
  isLoading = signal(true);

  /** Résultat brut retourné par le service, branché directement sur la notification. */
  notifMessage = signal('');
  notifSuccess = signal(true);

  ngOnInit(): void {
    this.route.paramMap
      .pipe(
        // À chaque changement d'ID dans l'URL, on refait une requête pour récupérer les détails du Pokémon correspondant.
        switchMap((params) => {
          this.isLoading.set(true);
          const id = Number(params.get('id'));
          return this.pokeapiService.getPokemonDetail(id);
        }),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe({
        next: (data) => {
          this.pokemon.set(data);
          this.isLoading.set(false);
        },
        error: () => this.isLoading.set(false),
      });
  }

  /**
   * Délègue entièrement au service et branche le résultat
   * directement sur les signaux de la notification.
   * Aucune logique métier ici.
   */
  addToTeam(): void {
    const p = this.pokemon();
    if (!p) return;

    const { success, message } = this.teamService.addToTeam(p);
    this.notifSuccess.set(success);
    this.notifMessage.set('');
    setTimeout(() => this.notifMessage.set(message));
  }
}