import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { POKEAPI_CONFIG } from '../../config/pokeapi.config';
import { Pokemon, PokemonListResponse } from '../models/pokemon-list.model';
import { PokemonDetail } from '../models/pokemon-detail.model';

@Injectable({
  providedIn: 'root',
})
export class PokeapiService {
  private http = inject(HttpClient);

  /**
   * Récupère la liste des Pokémon depuis l'API.
   * @param limit le nombre maximum de Pokémon à récupérer (par défaut: 151 la premiere gen)
   * @returns Un Observable contenant un tableau de Pokémon formatés.
   */
  getPokemonList(limit: number = 151): Observable<Pokemon[]> {
    return this.http
      .get<PokemonListResponse>(`${POKEAPI_CONFIG.baseUrl}/pokemon?limit=${limit}`)
      .pipe(
        map((response) =>
          response.results.map((poke) => {
            const pokeId = this.extractIdFromUrl(poke.url);
            return {
              id:       pokeId,
              name:     poke.name,
              imageUrl: `${POKEAPI_CONFIG.imageUrlBase}${pokeId}.png`,
            };
          }),
        ),
      );
  }

  /**
   * Récupère les détails complets d'un Pokémon par son ID.
   * @param id L'identifiant du Pokémon
   * @returns Un Observable contenant les détails complets du Pokémon
   */
  getPokemonDetail(id: number): Observable<PokemonDetail> {
    return this.http.get<PokemonDetail>(`${POKEAPI_CONFIG.pokemonUrl}/${id}`);
  }

  /**
   * Récupère l'ID du Pokémon à partir de son URL
   * @param url l'URL de l'api pour un Pokémon spécifique (ex: https://pokeapi.co/api/v2/pokemon/1/)
   * @returns L'ID du Pokémon
   */
  private extractIdFromUrl(url: string): number {
    const urlParts = url.split('/');
    const stringId = urlParts[urlParts.length - 2];
    return stringId ? parseInt(stringId, 10) : 0;
  }
}