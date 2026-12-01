import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  FormBuilder,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';

import { MatDialogModule, MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { Veterinario } from '../../models/veterinario';



@Component({
  selector: 'app-veterinario-form',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatDialogModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule
  ],
  templateUrl: './veterinario-form.html',
  styleUrl: './veterinario-form.css'
})
export class VeterinarioForm implements OnInit {

  private fb = inject(FormBuilder);

  private dialogRef = inject(MatDialogRef<VeterinarioForm>);

  veterinario = inject<Veterinario | null>(MAT_DIALOG_DATA);

  titulo = 'Registrar veterinario';

  formulario = this.fb.group({
    nombre: ['', Validators.required],
    apellido: ['', Validators.required],
    especialidad: ['', Validators.required],
    celular: ['', Validators.required],
    matriculaProfesional: ['', Validators.required],
  });

  ngOnInit(): void {

    if (this.veterinario) {

      this.titulo = 'Editar veterinario';

      this.formulario.patchValue({
        nombre: this.veterinario.nombre,
        apellido: this.veterinario.apellido,
        especialidad: this.veterinario.especialidad,
        celular: this.veterinario.celular,
        matriculaProfesional: this.veterinario.matriculaProfesional,
      });

    }

  }

  guardar(): void {

    if (this.formulario.invalid) {
      this.formulario.markAllAsTouched();
      return;
    }

    this.dialogRef.close(this.formulario.getRawValue());

  }

  cancelar(): void {
    this.dialogRef.close();
  }

}



