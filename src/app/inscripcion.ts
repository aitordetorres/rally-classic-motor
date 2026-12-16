import { Component, signal } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';

@Component({
  selector: 'app-inscripcion',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './inscripcion.html',
})
export class Inscripcion {
  // Calculo el año máximo para aceptar coches con al menos 30 años.
  anioMaximo = new Date().getFullYear() - 30;
  participante = signal('');

  registrar(formulario: NgForm) {
    // Compruebo que el año sea entero, además de estar dentro del intervalo.
    if (!Number.isInteger(formulario.value.anio) && formulario.controls['anio'].valid) {
      formulario.controls['anio'].setErrors({ entero: true });
    }
    if (formulario.invalid) {
      // Marco los campos para que se vean todos los errores.
      formulario.control.markAllAsTouched();
      return;
    }
    // Muestro la confirmación y limpio el formulario para poder probarlo otra vez.
    this.participante.set(formulario.value.nombre.trim());
    formulario.resetForm();
  }
}
