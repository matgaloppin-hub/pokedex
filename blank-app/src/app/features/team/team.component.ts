import { Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { TeamService } from '../../core/services/team.service';
import { TypeColorPipe } from '../../shared/pipes/type-color.pipe';
import { NotificationComponent } from '../../shared/components/notification/notification.component';
import { PokemonDetail } from '../../core/models/pokemon-detail.model';
import { NotificationOperation } from '../../core/models/notification-operation.model';
@Component({
  selector: 'app-team',
  standalone: true,
  imports: [RouterLink, ReactiveFormsModule, TypeColorPipe, NotificationComponent],
  templateUrl: './team.component.html',
  styleUrl: './team.component.scss',
})
export class TeamComponent {
  private teamService = inject(TeamService);

  team      = this.teamService.team;
  teamName  = this.teamService.teamName;
  slots     = [0, 1, 2, 3, 4, 5];
  notifMessage = signal('');
  notifSuccess = signal(true);

  teamForm = new FormGroup({
    teamName: new FormControl('', [
      Validators.required,
      Validators.minLength(3),
      Validators.maxLength(20),
    ]),
  });

  removeFromTeam(pokemon: PokemonDetail): void {
    this.notify(this.teamService.removeFromTeam(pokemon));
  }

  onSubmit(): void {
    if (this.teamForm.valid) {
      const name = this.teamForm.value.teamName ?? '';
      this.teamService.setTeamName(name);
      this.teamForm.reset();

      const result: NotificationOperation = { success: true, message: `Équipe "${name}" enregistrée !` };
      this.notify(result);
    }
  }

  private notify(result: NotificationOperation): void {
    this.notifSuccess.set(result.success);
    this.notifMessage.set('');
    setTimeout(() => this.notifMessage.set(result.message));
  }
}