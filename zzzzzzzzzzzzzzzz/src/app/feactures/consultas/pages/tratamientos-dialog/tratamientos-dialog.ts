
import {
  Component,
  Inject,
  OnInit,
  inject,
  ChangeDetectorRef
} from '@angular/core';

import { CommonModule } from '@angular/common';

import { MAT_DIALOG_DATA, MatDialogModule } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatDividerModule } from '@angular/material/divider';

import { TratamientoServices } from '../../../tratamientos/services/tratamiento-services';
import { Tratamiento } from '../../../tratamientos/models/tratamiento';

interface DialogData {
  consultaId: number;
  motivo: string;
  mascotaNombre: string;
}

@Component({
  selector: 'app-tratamientos-dialog',
  standalone: true,
  imports: [
    CommonModule,
    MatDialogModule,
    MatButtonModule,
    MatIconModule,
    MatCardModule,
    MatProgressSpinnerModule,
    MatDividerModule
  ],
  templateUrl: './tratamientos-dialog.html',
  styleUrl: './tratamientos-dialog.css'
})
export class TratamientosDialog implements OnInit {

  private tratamientoService = inject(TratamientoServices);
  private cdr = inject(ChangeDetectorRef);

  tratamientos: Tratamiento[] = [];

  cargando = false;
  error = false;

  constructor(
    @Inject(MAT_DIALOG_DATA) public data: DialogData
  ) {}

  ngOnInit(): void {
    this.obtenerTratamientos();
  }

  obtenerTratamientos(): void {

    this.cargando = true;
    this.error = false;
    this.tratamientos = [];

    this.tratamientoService
      .obtenerPorConsulta(this.data.consultaId)
      .subscribe({

        next: (respuesta: Tratamiento[]) => {

          console.log('Tratamientos recibidos:', respuesta);

          this.tratamientos = respuesta ?? [];
          this.cargando = false;

          this.cdr.detectChanges();

          console.log('Cargando:', this.cargando);
          console.log('Cantidad:', this.tratamientos.length);

        },

        error: (error) => {

          console.error('Error al obtener tratamientos:', error);

          this.error = true;
          this.cargando = false;

          this.cdr.detectChanges();

        }

      });

  }

}
