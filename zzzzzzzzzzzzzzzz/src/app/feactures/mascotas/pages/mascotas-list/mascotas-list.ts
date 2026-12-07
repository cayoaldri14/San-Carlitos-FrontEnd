import { Component, inject } from '@angular/core';

import {
  MatTableDataSource,
  MatTableModule
} from '@angular/material/table';

import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSortModule } from '@angular/material/sort';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatPaginatorModule, PageEvent } from '@angular/material/paginator';
import { MatTooltipModule } from '@angular/material/tooltip';
import { CommonModule } from '@angular/common';

import { MascotasService } from '../../services/mascotas';
import { Mascota } from '../../models/mascota';
import { MascotaForm } from '../mascota-form/mascota-form';
import { ConfirmarDialog } from '../confirmar-dialog/confirmar-dialog';
import { FormsModule } from '@angular/forms';


@Component({
  selector: 'app-mascotas-list',
  imports: [
    CommonModule,
    MatDialogModule,
    MatTableModule,
    MatButtonModule,
    MatIconModule,
    MatPaginatorModule,
    MatSnackBarModule,
    MatTooltipModule,
    MatFormFieldModule,
   MatInputModule,
   MatSortModule,
   FormsModule
  ],
  templateUrl: './mascotas-list.html',
  styleUrl: './mascotas-list.css',
})
export class MascotasList {

  private mascotaService = inject(MascotasService);
  private dialog = inject(MatDialog);
  private snackBar = inject(MatSnackBar);

  // COLUMNAS DE LA TABLA
  columnas: string[] = [
    'id',
    'nombre',
    'especie',
    'raza',
    'sexo',
    'fechaNacimiento',
    'propietarioId',
    'acciones'
  ];

  // FUENTE DE DATOS
  dataSource = new MatTableDataSource<Mascota>([]);

  totalRegistros = 0;
  paginaActual = 0;
  tamanioPagina = 5;
  filtro = '';

  ngOnInit(): void {
    this.listar();
  }

  // LISTAR MASCOTAS PAGINADAS
  listar(): void {

  const valor = this.filtro.trim();

  const consulta = {
  pageNumber: this.paginaActual + 1,
  pageSize: this.tamanioPagina,
  nombre: this.filtro || undefined,
  especie: this.filtro || undefined,
  propietarioNombre: this.filtro || undefined
};

  this.mascotaService.listarPaginado(consulta).subscribe({

    next: (respuesta) => {

      this.dataSource.data = respuesta.items;
      this.totalRegistros = respuesta.totalCount;
      this.paginaActual = respuesta.pageNumber - 1;
      this.tamanioPagina = respuesta.pageSize;

    },

    error: () => {
      this.mensaje('Error al cargar las mascotas');
    }

  });

}

buscar(event: Event): void {

  const valor = (event.target as HTMLInputElement).value;

  this.filtro = valor.trim();

  this.paginaActual = 0;

  this.listar();

}

  // CAMBIAR DE PÁGINA O TAMAÑO
  cambiarPagina(event: PageEvent): void {

    this.paginaActual = event.pageIndex;

    this.tamanioPagina = event.pageSize;

    this.listar();

  }

  // NUEVA MASCOTA
  nuevo(): void {

    const dialogRef = this.dialog.open(MascotaForm, {
      width: '550px',
      disableClose: true,
      data: null
    });

    dialogRef.afterClosed().subscribe(resultado => {

      if (resultado) {

        this.mascotaService.registrar(resultado).subscribe({

          next: () => {

            this.mensaje('Mascota registrada correctamente');

            // VOLVER A LA PRIMERA PÁGINA
            this.paginaActual = 0;

            this.listar();

          },

          error: () => {
            this.mensaje('Error al registrar la mascota');
          }

        });

      }

    });

  }

  // EDITAR MASCOTA
  editar(mascota: Mascota): void {

    const dialogRef = this.dialog.open(MascotaForm, {
      width: '550px',
      disableClose: true,
      data: mascota
    });

    dialogRef.afterClosed().subscribe(resultado => {

      if (resultado) {

        this.mascotaService.actualizar(mascota.id, resultado).subscribe({

          next: () => {

            this.mensaje('Mascota actualizada correctamente');

            this.listar();

          },

          error: () => {
            this.mensaje('Error al actualizar la mascota');
          }

        });

      }

    });

  }

  // ELIMINAR MASCOTA
  
eliminar(mascota: Mascota): void {

  const dialogRef = this.dialog.open(ConfirmarDialog, {
    width: '400px',
    disableClose: true
  });

  dialogRef.afterClosed().subscribe(confirmado => {

    if (confirmado) {

      this.mascotaService.eliminar(mascota.id).subscribe({

        next: () => {

          this.mensaje('Mascota eliminada correctamente');

          this.listar();

        },

        error: (error) => {

          if (error.status === 409) {

            this.mensaje(
              error.error?.mensaje ||
              'No se puede eliminar la mascota porque tiene consultas activas.'
            );

          } else {

            this.mensaje('Ocurrió un error al eliminar la mascota. Intente nuevamente.');

          }

        }

      });

    }

  });

}


  // MENSAJES
  private mensaje(texto: string): void {

    this.snackBar.open(texto, 'Cerrar', {
      duration: 3000,
      horizontalPosition: 'end',
      verticalPosition: 'top'
    });

  }

}
