import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-guia-estilo',
  standalone: true,
  templateUrl: './guia-estilo.html',
})
export class GuiaEstilo {
  pulsaciones = signal(0);

  sumarUno = (total: number) => total + 1;
}
