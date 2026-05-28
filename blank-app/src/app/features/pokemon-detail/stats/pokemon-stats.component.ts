import { Component, inject } from '@angular/core';
import { PokemonDetailComponent } from '../pokemon-detail.component';
import { TypeColorPipe } from '../../../shared/pipes/type-color.pipe';

@Component({
  selector: 'app-pokemon-stats',
  standalone: true,
  imports: [TypeColorPipe],
  templateUrl:  './pokemon-stats.component.html',
  styleUrl:    './pokemon-stats.component.scss',
})
export class PokemonStatsComponent {
  parent = inject(PokemonDetailComponent);
  pokemon = this.parent.pokemon;
}