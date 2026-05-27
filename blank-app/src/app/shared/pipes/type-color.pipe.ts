import { Pipe, PipeTransform } from '@angular/core';
import { TYPE_COLORS } from '../../core/models/styles/pokemon-colors';
import { PokemonType } from '../../core/models/enums/pokemon-type.enum';



@Pipe({
  name: 'typeColor',
  standalone: true // Important pour les composants modernes
})
export class TypeColorPipe implements PipeTransform {

    /**
     * Transforme un type de Pokémon en sa couleur correspondante.
     * @param value Le type de Pokémon (ex: 'fire', 'water', etc.)
     * @returns La couleur associée à ce type (ex: '#F08030' pour 'fire')
     */
  transform(value: string): string {
    const type = value as PokemonType;
    return TYPE_COLORS[type] ?? '#A8A878';
  }
}