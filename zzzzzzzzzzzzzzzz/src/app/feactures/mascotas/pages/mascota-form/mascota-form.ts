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

import { Mascota } from '../../models/mascota';
import { Propietario } from '../../../propietarios/models/propietario';
import { PropietarioServices } from '../../../propietarios/services/propietario-services';

@Component({
  selector: 'app-mascota-form',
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
  templateUrl: './mascota-form.html',
  styleUrl: './mascota-form.css'
})
export class MascotaForm implements OnInit {

  private fb = inject(FormBuilder);
  private dialogRef = inject(MatDialogRef<MascotaForm>);
   private propietarioServices = inject(PropietarioServices);

  // Estado del formulario
   guardando = false;
   propietarios: Propietario[] = [];

  mascota = inject<Mascota | null>(MAT_DIALOG_DATA);

  titulo = 'Registrar mascota';

  formulario = this.fb.group({
    nombre: ['', Validators.required],
    especie: ['', Validators.required],
    raza: ['', Validators.required],
    sexo: ['', Validators.required],
    fechaNacimiento: ['', Validators.required],
    propietarioId: [null as number | null, Validators.required]
  });

  ngOnInit(): void {

    if (this.mascota) {

      this.titulo = 'Editar mascota';

      this.formulario.patchValue({
        nombre: this.mascota.nombre,
        especie: this.mascota.especie,
        raza: this.mascota.raza,
        sexo: this.mascota.sexo,
        fechaNacimiento: this.mascota.fechaNacimiento,
        propietarioId: this.mascota.propietarioId
      });

    }
    this.listarPropietarios();

  }

    listarPropietarios(): void {
    this.propietarioServices.listarPaginado({
      pageNumber: 1,
      pageSize: 100
    }).subscribe({
      next: (data) => {
        this.propietarios = data.items;
      },
      error: (error) => {
        console.error('Error al listar propietarios:', error);
      }
    });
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

