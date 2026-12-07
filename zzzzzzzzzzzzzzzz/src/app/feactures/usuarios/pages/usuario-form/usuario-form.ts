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
import { Usuario } from '../../models/usuario';



@Component({
  selector: 'app-usuario-form',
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
  templateUrl: './usuario-form.html',
  styleUrl: './usuario-form.css'
})
export class UsuarioForm implements OnInit {

  private fb = inject(FormBuilder);

  private dialogRef = inject(MatDialogRef<UsuarioForm>);

  usuario = inject<Usuario | null>(MAT_DIALOG_DATA);

  titulo = 'Registrar usuario';

  formulario = this.fb.group({
    nombreUsuario: ['', Validators.required],
    correo: ['', Validators.required],
    password: ['', [Validators.required, Validators.minLength(8)]],
    rol: ['Usuario', Validators.required]
  });

  ngOnInit(): void {

  if (this.usuario) {

    this.titulo = 'Editar usuario';

    this.formulario.patchValue({
      nombreUsuario: this.usuario.nombreUsuario,
      correo: this.usuario.correo,
      rol: this.usuario.rol
    });

    this.formulario.get('password')?.clearValidators();
    this.formulario.get('password')?.updateValueAndValidity();

  }

}

  guardar(): void {

  if (this.formulario.invalid) {
    this.formulario.markAllAsTouched();
    return;
  }

  const datos = this.formulario.getRawValue();

  if (this.usuario) {

    const { password, ...datosActualizacion } = datos;

    this.dialogRef.close(datosActualizacion);

    return;
  }

  this.dialogRef.close(datos);
}


cancelar(): void {
  this.dialogRef.close();
}

}