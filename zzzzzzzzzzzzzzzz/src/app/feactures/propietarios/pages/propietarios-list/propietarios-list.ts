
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
import { PropietarioServices } from '../../services/propietario-services';
import { Propietario } from '../../models/propietario';
import { PropietarioForm } from '../propietario-form/propietario-form';
import { ConfirmarDialog } from '../confirmar-dialog/confirmar-dialog';
import { FormsModule } from '@angular/forms';


@Component({
  selector: 'app-propietarios-list',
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
  templateUrl: './propietarios-list.html',
  styleUrl: './propietarios-list.css',
})
export class PropietariosList {

  private propietarioService = inject(PropietarioServices);
  private dialog = inject(MatDialog);
  private snackBar = inject(MatSnackBar);

  // COLUMNAS DE LA TABLA
  columnas: string[] = [
    'id',
    'nombre',
    'apellido',
    'celular',
    'direccion',
    'correo',
    'fechaRegistro',
    'acciones'
  ];

  // FUENTE DE DATOS
  dataSource = new MatTableDataSource<Propietario>([]);

  // CONFIGURACIÓN DE PAGINACIÓN
  totalRegistros = 0;
  paginaActual = 0;
  tamanioPagina = 5;
  filtro = '';

  ngOnInit(): void {
    this.listar();
  }

  // LISTAR PROPIETARIOS PAGINADOS
  listar(): void {

    const consulta = {
      pageNumber: this.paginaActual + 1,
      pageSize: this.tamanioPagina,
      nombre: this.filtro || undefined,
      apellido: this.filtro || undefined,
      correo: this.filtro || undefined
};

    this.propietarioService.listarPaginado(consulta).subscribe({

      next: (respuesta) => {

        this.dataSource.data = respuesta.items;

        this.totalRegistros = respuesta.totalCount;

        this.paginaActual = respuesta.pageNumber - 1;

        this.tamanioPagina = respuesta.pageSize;

      },

      error: () => {
        this.mensaje('Error al cargar los propietarios');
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

  nuevo(): void {

    const dialogRef = this.dialog.open(PropietarioForm, {
      width: '550px',
      disableClose: true,
      data: null
    });

    dialogRef.afterClosed().subscribe(resultado => {

      if (resultado) {

        this.propietarioService.registrar(resultado).subscribe({

          next: () => {

            this.mensaje('Propietario registrado correctamente');

            // VOLVER A LA PRIMERA PÁGINA
            this.paginaActual = 0;

            this.listar();

          },

          error: () => {
            this.mensaje('Error al registrar el propietario');
          }

        });

      }

    });

  }

  // EDITAR PROPIETARIO
  editar(propietario: Propietario): void {

    const dialogRef = this.dialog.open(PropietarioForm, {
      width: '550px',
      disableClose: true,
      data: propietario
    });

    dialogRef.afterClosed().subscribe(resultado => {

      if (resultado) {

        this.propietarioService.actualizar(propietario.id, resultado).subscribe({

          next: () => {

            this.mensaje('Propietario actualizado correctamente');

            this.listar();

          },

          error: () => {
            this.mensaje('Error al actualizar el propietario');
          }

        });

      }

    });

  }

  // ELIMINAR PROPIETARIO
  
eliminar(propietario: Propietario): void {

  const dialogRef = this.dialog.open(ConfirmarDialog, {
    width: '400px',
    disableClose: true
  });

  dialogRef.afterClosed().subscribe(confirmado => {

    if (confirmado) {

      this.propietarioService.eliminar(propietario.id).subscribe({

        next: () => {

          this.mensaje('Propietario eliminado correctamente');

          this.listar();

        },

        error: (error) => {

          if (error.status === 409) {

            this.mensaje(
              error.error?.mensaje ||
              'No se puede eliminar el propietario porque tiene mascotas activas.'
            );

          } else {

            this.mensaje(
              'Ocurrió un error al eliminar el propietario. Intente nuevamente.'
            );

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
