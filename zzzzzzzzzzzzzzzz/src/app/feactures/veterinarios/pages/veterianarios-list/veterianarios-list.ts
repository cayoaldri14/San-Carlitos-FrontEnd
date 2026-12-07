import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatPaginatorModule, PageEvent } from '@angular/material/paginator';
import { MatSortModule } from '@angular/material/sort';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatTooltipModule } from '@angular/material/tooltip';
import { ConfirmarDialog } from '../confirmar-dialog/confirmar-dialog';
import { VeterinarioForm } from '../veterinario-form/veterinario-form';
import { Veterinario } from '../../models/veterinario';
import { VeterinarioServices } from '../../services/veterinario-services';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-veterinario-list',
  standalone: true,
  imports: [
    CommonModule,
    MatDialogModule,
    MatTableModule,
    MatButtonModule,
    MatIconModule,
    MatFormFieldModule,
    MatInputModule,
    MatPaginatorModule,
    MatSortModule,
    MatSnackBarModule,
    MatTooltipModule,
    CommonModule,
    FormsModule,
  ],
  templateUrl: './veterianarios-list.html',
  styleUrl: './veterianarios-list.css'
})
export class VeterinariosList implements OnInit {

  private veterinarioServices = inject(VeterinarioServices);
  private dialog = inject(MatDialog);
  private snackBar = inject(MatSnackBar);

  columnas: string[] = [
    'id',
    'nombre',
    'apellido',
    'especialidad',
    'celular',
    'matriculaProfesional',
    'acciones'
  ];

  dataSource = new MatTableDataSource<Veterinario>([]);

  totalRegistros = 0;
  paginaActual = 0;
  tamanioPagina = 5;
  filtro = '';

  ngOnInit(): void {
    this.listar();
  }


listar() {
  const consulta = {
    pageNumber: this.paginaActual + 1,
    pageSize: this.tamanioPagina,
    nombre: this.filtro || undefined,
    apellido: this.filtro || undefined,
    especialidad: this.filtro || undefined
  };

  this.veterinarioServices.listarPaginado(consulta).subscribe({
    next: respuesta => {
      this.dataSource.data = respuesta.items;
      this.totalRegistros = respuesta.totalCount;
      this.paginaActual = respuesta.pageNumber - 1;
      this.tamanioPagina = respuesta.pageSize;
    },
    error: () => this.mensaje('Error al cargar los veterinarios')
  });
}


buscar(event: Event): void {

  const valor = (event.target as HTMLInputElement).value;

  this.filtro = valor.trim();

  this.paginaActual = 0;

  this.listar();

}

cambiarPagina(event: PageEvent): void {
  this.paginaActual = event.pageIndex;
  this.tamanioPagina = event.pageSize;
  this.listar();
}

  nuevo(): void {

    const dialogRef = this.dialog.open(VeterinarioForm, {
      width: '550px',
      disableClose: true,
      data: null
    });

    dialogRef.afterClosed().subscribe(resultado => {

      if (resultado) {

        this.veterinarioServices.registrar(resultado).subscribe({
          next: () => {
            this.mensaje('Veterinario registrado correctamente');
            this.paginaActual = 0;
            this.listar();
          },
          error: () => {
            this.mensaje('Error al registrar el veterinario');
          }
        });

      }

    });

  }

  editar(veterinario: Veterinario): void {

    const dialogRef = this.dialog.open(VeterinarioForm, {
      width: '550px',
      disableClose: true,
      data: veterinario
    });

    dialogRef.afterClosed().subscribe(resultado => {

      if (resultado) {

        this.veterinarioServices.actualizar(veterinario.id, resultado).subscribe({
          next: () => {
            this.mensaje('Veterinario actualizado correctamente');
            this.listar();
          },
          error: () => {
            this.mensaje('Error al actualizar el veterinario');
          }
        });

      }

    });

  }

  
eliminar(veterinario: Veterinario): void {

  const dialogRef = this.dialog.open(ConfirmarDialog, {
    width: '400px',
    disableClose: true
  });

  dialogRef.afterClosed().subscribe(confirmado => {

    if (confirmado) {

      this.veterinarioServices.eliminar(veterinario.id).subscribe({

        next: () => {

          this.mensaje('Veterinario eliminado correctamente');

          this.listar();

        },

        error: (error) => {

          if (error.status === 409) {

            this.mensaje(
              error.error?.mensaje ||
              'No se puede eliminar el veterinario porque tiene consultas registradas.'
            );

          } else {

            this.mensaje(
              'Ocurrió un error al eliminar el veterinario. Intente nuevamente.'
            );

          }

        }

      });

    }

  });

}


  private mensaje(texto: string): void {

    this.snackBar.open(texto, 'Cerrar', {
      duration: 3000,
      horizontalPosition: 'end',
      verticalPosition: 'top'
    });

  }

}
