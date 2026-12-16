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
  // Guardo lo que se escribe y la categoría elegida. Una categoría vacía significa «Todas».
  busqueda = signal('');
  categoria = signal('');
  cargando = signal(true);
  error = signal(false);

  // Saco las categorías del JSON. Uso Set para mostrar cada categoría una sola vez.
  categorias = computed(() => [...new Set(this.vehiculos().map(vehiculo => vehiculo.categoria))]);

  // Recalculo qué coches muestro al cambiar el nombre o la categoría.
  filtrados = computed(() => {
    // Quito los espacios de los extremos y comparo en minúsculas.
    const texto = this.busqueda().trim().toLowerCase();
    const categoria = this.categoria();
    // Dejo el coche en la lista solo si cumple el filtro de nombre y el de categoría.
    return this.vehiculos().filter(vehiculo =>
      vehiculo.nombre.toLowerCase().includes(texto) &&
      (categoria === '' || vehiculo.categoria === categoria)
    );
  });

  constructor() {
    // Pido el archivo de public. Angular lo sirve como vehiculos.json.
    inject(HttpClient).get<Vehiculo[]>('vehiculos.json').subscribe({
      next: vehiculos => {
        // Al guardar los coches en la señal, se recalculan los resultados.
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
