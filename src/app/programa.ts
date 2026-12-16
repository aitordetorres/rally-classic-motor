import { Component } from '@angular/core';

@Component({
  selector: 'app-programa',
  standalone: true,
  templateUrl: './programa.html',
})
export class Programa {
  // Guardo el horario aquí para pintarlo con @for en la plantilla.
  actividades = [
    { hora: '09:00', nombre: 'Recepción y acreditaciones', lugar: 'Explanada del Puente del Rey' },
    { hora: '10:00', nombre: 'Salida de regularidad', lugar: 'Puente del Rey' },
    { hora: '11:00', nombre: 'Control intermedio', lugar: 'Lago de la Casa de Campo' },
    { hora: '12:30', nombre: 'Llegada y exposición', lugar: 'Puente del Rey' },
    { hora: '13:30', nombre: 'Entrega de reconocimientos', lugar: 'Zona de exposición' },
  ];
}
