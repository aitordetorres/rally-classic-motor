import { Component, signal } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';

@Component({
  selector: 'app-inscripcion',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './inscripcion.html',
})
export class Inscripcion {
  anioMaximo = new Date().getFullYear() - 30;
  participante = signal('');

  registrar(formulario: NgForm) {
    if (formulario.invalid) {
      formulario.control.markAllAsTouched();
      return;
    }
    this.participante.set(formulario.value.nombre.trim());
    formulario.resetForm();
  }
}
