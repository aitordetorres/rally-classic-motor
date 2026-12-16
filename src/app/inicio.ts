import { HttpClient } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Vehiculo } from './vehiculo';

@Component({
  selector: 'app-inicio',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './inicio.html',
})
export class Inicio {
  destacados = signal<Vehiculo[]>([]);
  error = signal(false);

  constructor() {
    inject(HttpClient).get<Vehiculo[]>('vehiculos.json').subscribe({
      // En portada muestro solo los coches que tienen destacado a true en el JSON.
      next: vehiculos => this.destacados.set(vehiculos.filter(vehiculo => vehiculo.destacado)),
      error: () => this.error.set(true),
    });
  }
}
