import { HttpClient } from '@angular/common/http';
import { Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Vehiculo } from './vehiculo';

@Component({
  selector: 'app-catalogo',
  standalone: true,
  imports: [FormsModule, RouterLink],
  templateUrl: './catalogo.html',
})
export class Catalogo {
  // Empiezo con la lista vacía hasta que se carga el JSON.
  vehiculos = signal<Vehiculo[]>([]);
  busqueda = signal('');
  categoria = signal('');
  cargando = signal(true);
  error = signal(false);

  categorias = computed(() => [...new Set(this.vehiculos().map(vehiculo => vehiculo.categoria))]);

  // Recalculo qué coches muestro al cambiar el nombre o la categoría.
  filtrados = computed(() => {
    const texto = this.busqueda().trim().toLowerCase();
    const categoria = this.categoria();
    return this.vehiculos().filter(vehiculo =>
      vehiculo.nombre.toLowerCase().includes(texto) &&
      (categoria === '' || vehiculo.categoria === categoria)
    );
  });

  constructor() {
    inject(HttpClient).get<Vehiculo[]>('vehiculos.json').subscribe({
      next: vehiculos => {
        this.vehiculos.set(vehiculos);
        this.cargando.set(false);
      },
      error: () => {
        this.error.set(true);
        this.cargando.set(false);
      },
    });
  }
}
