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
import { Propietario } from '../../models/propietario';



@Component({
  selector: 'app-propietario-form',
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
  templateUrl: './propietario-form.html',
  styleUrl: './propietario-form.css'
})
export class PropietarioForm implements OnInit {

  private fb = inject(FormBuilder);

  private dialogRef = inject(MatDialogRef<PropietarioForm>);

  propietario = inject<Propietario | null>(MAT_DIALOG_DATA);

  titulo = 'Registrar propietario';

  formulario = this.fb.group({
    nombre: ['', Validators.required],
    apellido: ['', Validators.required],
    celular: ['', Validators.required],
    direccion: ['', Validators.required],
    correo: ['', Validators.required],
    fechaRegistro: ['', Validators.required]
  });

  ngOnInit(): void {

    if (this.propietario) {

      this.titulo = 'Editar propietario';

      this.formulario.patchValue({
        nombre: this.propietario.nombre,
        apellido: this.propietario.apellido,
        celular: this.propietario.celular,
        direccion: this.propietario.direccion,
        correo: this.propietario.correo,
        fechaRegistro: this.propietario.fechaRegistro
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


