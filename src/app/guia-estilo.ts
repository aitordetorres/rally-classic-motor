import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-guia-estilo',
  standalone: true,
  templateUrl: './guia-estilo.html',
})
export class GuiaEstilo {
  // Uso el contador para comprobar que los botones de ejemplo responden.
  pulsaciones = signal(0);

  sumarUno = (total: number) => total + 1;
}
