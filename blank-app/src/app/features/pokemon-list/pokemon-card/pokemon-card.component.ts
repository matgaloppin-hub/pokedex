import { Component, input, output } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Pokemon } from '../../../core/models/pokemon-list.model';

@Component({
  selector: 'app-pokemon-card',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './pokemon-card.component.html',
  styleUrl: './pokemon-card.component.scss'
})
export class PokemonCardComponent {
  pokemon = input.required<Pokemon>();
  addToTeam = output<Pokemon>();
}