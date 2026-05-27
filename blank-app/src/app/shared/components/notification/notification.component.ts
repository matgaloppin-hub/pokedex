import { Component, input, signal, effect, OnDestroy } from '@angular/core';

@Component({
  selector: 'app-notification',
  standalone: true,
  templateUrl: './notification.component.html',
  styleUrl: './notification.component.scss',
})
export class NotificationComponent implements OnDestroy {
  message = input<string>('');
  success = input<boolean>(true);

  visible = signal(false);

  private timer: ReturnType<typeof setTimeout> | null = null;

  constructor() {

    /**
     * Affiche la notification pendant 3 secondes à chaque fois que le message change.
     */
    effect(() => {
      const msg = this.message();
      if (!msg) return;

      if (this.timer) clearTimeout(this.timer);

      this.visible.set(true);
      this.timer = setTimeout(() => this.visible.set(false), 3000);
    });
  }

  /** Nettoyage du timer si le composant est détruit avant les 3s. */
  ngOnDestroy(): void {
    if (this.timer) clearTimeout(this.timer);
  }
}