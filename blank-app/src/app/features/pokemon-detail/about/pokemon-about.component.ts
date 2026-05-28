import { Component, inject } from '@angular/core';
import { PokemonDetailComponent } from '../pokemon-detail.component';

@Component({
  selector: 'app-pokemon-about',
  standalone: true,
  templateUrl: './pokemon-about.component.html',
})
export class PokemonAboutComponent {
  parent = inject(PokemonDetailComponent);
  pokemon = this.parent.pokemon;
}