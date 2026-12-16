import { HttpClient } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Vehiculo } from './vehiculo';

@Component({
  selector: 'app-ficha',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './ficha.html',
})
export class Ficha {
  vehiculo = signal<Vehiculo | undefined>(undefined);
  cargando = signal(true);
  error = signal(false);

  constructor() {
    // Busco un solo coche con el id de la dirección.
    // En /vehiculos/mini, el parámetro id vale mini.
    const id = inject(ActivatedRoute).snapshot.paramMap.get('id');
    inject(HttpClient).get<Vehiculo[]>('vehiculos.json').subscribe({
      next: vehiculos => {
        // Uso find porque para la ficha solo necesito el primer coche con ese id.
        this.vehiculo.set(vehiculos.find(vehiculo => vehiculo.id === id));
        this.cargando.set(false);
      },
      error: () => {
        this.error.set(true);
        this.cargando.set(false);
      },
    });
  }
}
