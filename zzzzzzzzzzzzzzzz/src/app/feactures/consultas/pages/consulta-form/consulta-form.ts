import { CommonModule } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import {
  FormArray,
  FormBuilder,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';
import { Router } from '@angular/router';

// Angular Material
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatDividerModule } from '@angular/material/divider';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSelectModule } from '@angular/material/select';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';

// Servicios y modelos
import { ConsultaServices } from '../../services/consulta-services';
import { ConsultaCreate } from '../../models/consulta-create';
import { VeterinarioServices } from '../../../veterinarios/services/veterinario-services';
import { MascotasService } from '../../../mascotas/services/mascotas';
import { Veterinario } from '../../../veterinarios/models/veterinario';
import { Mascota } from '../../../mascotas/models/mascota';

@Component({
  selector: 'app-consulta-form',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule,
    MatSelectModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatDividerModule,
    MatSnackBarModule,
    MatProgressSpinnerModule
  ],
  templateUrl: './consulta-form.html',
  styleUrl: './consulta-form.css'
})
export class ConsultaForm implements OnInit {

  // Inyección de dependencias
  private fb = inject(FormBuilder);
  private consultaService = inject(ConsultaServices);
  private snackBar = inject(MatSnackBar);
  private router = inject(Router);
  private mascotasService = inject(MascotasService);
  private veterinarioServices = inject(VeterinarioServices);


  // Estado del formulario
  guardando = false;
  mascotas: Mascota[] = [];
  veterinarios: Veterinario[] = [];

  // Formulario principal
  formulario = this.fb.group({
    mascotaId: [null as number | null, Validators.required],
    veterinarioId: [null as number | null, Validators.required],

    fechaConsulta: ['', Validators.required],

    motivo: ['', [
      Validators.required,
      Validators.minLength(3),
      Validators.maxLength(250)
    ]],

    diagnostico: ['', [
      Validators.required,
      Validators.minLength(3),
      Validators.maxLength(500)
    ]],

    costo: [0, [
      Validators.required,
      Validators.min(0),
      Validators.max(1000000)
    ]],

    tratamientos: this.fb.array([
      this.crearTratamiento()
    ])
  });

  // Obtener el FormArray de tratamientos
  get tratamientos(): FormArray {
    return this.formulario.get('tratamientos') as FormArray;
  }

  // Crear un nuevo tratamiento
  crearTratamiento() {
    return this.fb.group({
      descripcion: ['', [
        Validators.required,
        Validators.minLength(1),
        Validators.maxLength(300)
      ]],

      medicamento: ['', [
        Validators.required,
        Validators.maxLength(150)
      ]],

      dosis: ['', [
        Validators.required,
        Validators.maxLength(100)
      ]],

      duracionDias: [1, [
        Validators.required,
        Validators.min(1),
        Validators.max(3650)
      ]],

      costo: [0, [
        Validators.required,
        Validators.min(0),
        Validators.max(1000000)
      ]]
    });
  }

  // Agregar tratamiento
  agregarTratamiento(): void {
    this.tratamientos.push(this.crearTratamiento());
  }

  // Eliminar tratamiento
  eliminarTratamiento(index: number): void {
    if (this.tratamientos.length > 1) {
      this.tratamientos.removeAt(index);
    }
  }

  // Calcular el costo de los tratamientos
  get costoTratamientos(): number {
    return this.tratamientos.controls.reduce((total, control) => {
      return total + Number(control.get('costo')?.value || 0);
    }, 0);
  }

  // Calcular el costo total
  get costoTotal(): number {
    const costoConsulta = Number(
      this.formulario.get('costo')?.value || 0
    );

    return costoConsulta + this.costoTratamientos;
  }

  ngOnInit(): void {
    this.listarMascotas();
    this.listarVeterinarios();
  }

  listarMascotas(): void {
    this.mascotasService.listarPaginado({
      pageNumber: 1,
      pageSize: 100
    }).subscribe({
      next: (data) => {
        this.mascotas = data.items;
      },
      error: (error) => {
        console.error('Error al listar mascotas:', error);
      }
    });
  }

  listarVeterinarios(): void {
    this.veterinarioServices.listarPaginado({
      pageNumber: 1,
      pageSize: 100
    }).subscribe({
      next: (data) => {
        this.veterinarios = data.items;
      },
      error: (error) => {
        console.error('Error al listar veterinarios:', error);
      }
    });
  }

  // Registrar consulta completa
  guardar(): void {

    if (this.formulario.invalid) {
      this.formulario.markAllAsTouched();

      this.snackBar.open(
        'Verifique los campos obligatorios.',
        'Cerrar',
        { duration: 3000 }
      );

      return;
    }

    if (this.guardando) {
      return;
    }

    const valor = this.formulario.getRawValue();

    const dto: ConsultaCreate = {
      mascotaId: valor.mascotaId!,
      veterinarioId: valor.veterinarioId!,
      fechaConsulta: valor.fechaConsulta!,
      motivo: valor.motivo!,
      diagnostico: valor.diagnostico!,
      costo: Number(valor.costo),

      tratamientos: valor.tratamientos.map(t => ({
        descripcion: t.descripcion!,
        medicamento: t.medicamento!,
        dosis: t.dosis!,
        duracionDias: Number(t.duracionDias),
        costo: Number(t.costo)
      }))
    };

    this.guardando = true;

    this.consultaService.consultaCreate(dto).subscribe({

      next: (respuesta) => {
        this.guardando = false;

        this.snackBar.open(
          `${respuesta.mensaje} Total: ${respuesta.costoTotal} Bs.`,
          'Cerrar',
          { duration: 5000 }
        );

        this.router.navigate(['/consultas']);
      },

      error: (error) => {
        this.guardando = false;

        const mensaje = error.error?.mensaje ||
          'No se pudo registrar la consulta.';

        this.snackBar.open(
          mensaje,
          'Cerrar',
          { duration: 5000 }
        );
      }

    });
  }

  // Cancelar y volver al listado
  cancelar(): void {
    this.router.navigate(['/consultas']);
  }

}

