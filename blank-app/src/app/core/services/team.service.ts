import { Injectable, signal, effect } from '@angular/core';
import { NotificationOperation } from '../models/notification-operation.model';
import { NotificationState } from '../models/enums/notification-state.enum';
import { PokemonDetail } from '../models/pokemon-detail.model';


const TEAM_MAX_SIZE = 6;

const NOTIFICATION_MAP: Record<NotificationState, NotificationOperation> = {
  [NotificationState.Added]:     { success: true,  message: `ajouté à l'équipe !` },
  [NotificationState.Duplicate]: { success: false, message: `est déjà dans l'équipe !` },
  [NotificationState.Full]:      { success: false, message: `Équipe complète ! (${TEAM_MAX_SIZE}/${TEAM_MAX_SIZE})` },
  [NotificationState.Removed]:   { success: true,  message: `retiré de l'équipe !` },
};

@Injectable({
  providedIn: 'root'
})
export class TeamService {
  private teamSignal = signal<PokemonDetail[]>([]);
  private teamNameSignal = signal<string | null>(null);

  team     = this.teamSignal.asReadonly();
  teamName = this.teamNameSignal.asReadonly();

  constructor() {
    effect(() => {
      console.log(`[TeamService] Équipe mise à jour (${this.teamSignal().length}/${TEAM_MAX_SIZE}) :`, this.teamSignal());
    });
  }

  /**
   * Set le nom de l'équipe
   * @param name le nom de l'équipe
   */
  setTeamName(name: string): void {
    this.teamNameSignal.set(name);
  }

  addToTeam(pokemon: PokemonDetail): NotificationOperation {
    //si l'équipe est déjà complète
    if (this.teamSignal().length >= TEAM_MAX_SIZE)
      return NOTIFICATION_MAP[NotificationState.Full];

    //si le Pokémon est déjà dans l'équipe
    if (this.teamSignal().find(p => p.id === pokemon.id))
      return { ...NOTIFICATION_MAP[NotificationState.Duplicate], message: `${pokemon.name} ${NOTIFICATION_MAP[NotificationState.Duplicate].message}` };

    //ajout du Pokémon à l'équipe
    this.teamSignal.update(current => [...current, pokemon]);
    return { ...NOTIFICATION_MAP[NotificationState.Added], message: `${pokemon.name} ${NOTIFICATION_MAP[NotificationState.Added].message}` };
  }

  /**
   * Retire un Pokémon de l'équipe
   * @param pokemon le Pokémon à retirer
   * @returns L'opération de notification correspondante
   */
  removeFromTeam(pokemon: PokemonDetail): NotificationOperation {
    this.teamSignal.update(current => current.filter(p => p.id !== pokemon.id));
    return { ...NOTIFICATION_MAP[NotificationState.Removed], message: `${pokemon.name} ${NOTIFICATION_MAP[NotificationState.Removed].message}` };
  }
}