import { Routes } from '@angular/router';
import { Catalogo } from './catalogo';
import { Ficha } from './ficha';
import { GuiaEstilo } from './guia-estilo';
import { Inicio } from './inicio';
import { Inscripcion } from './inscripcion';
import { Programa } from './programa';

export const routes: Routes = [
  // La ruta vacía abre Inicio. Cada dirección carga su componente dentro del router-outlet.
  { path: '', component: Inicio, title: 'Inicio | Classic Motor' },
  { path: 'vehiculos', component: Catalogo, title: 'Vehículos | Classic Motor' },
  // Uso el id de la dirección para abrir la ficha del coche correcto.
  { path: 'vehiculos/:id', component: Ficha, title: 'Ficha técnica | Classic Motor' },
  { path: 'programa', component: Programa, title: 'Programa | Classic Motor' },
  { path: 'inscripcion', component: Inscripcion, title: 'Inscripción | Classic Motor' },
  { path: 'guia-estilo', component: GuiaEstilo, title: 'Guía de estilo | Classic Motor' },
  { path: '**', redirectTo: '' },
];
