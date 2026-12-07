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
import { UsuarioServices } from '../../services/usuario-services';
import { Usuario } from '../../models/usuario';
import { UsuarioForm } from '../usuario-form/usuario-form';

@Component({
  selector: 'app-usuario-list',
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
    MatTooltipModule
  ],
  templateUrl: './usuarios-list.html',
  styleUrl: './usuarios-list.css'
})
export class UsuariosList implements OnInit {

  private usuarioServices = inject(UsuarioServices);
  private dialog = inject(MatDialog);
  private snackBar = inject(MatSnackBar);

  columnas: string[] = [
    'id',
    'nombreUsuario',
    'correo',
    'rol',
    'estado',
    'acciones'
  ];

  dataSource = new MatTableDataSource<Usuario>([]);

  totalRegistros = 0;
  paginaActual = 0;
  tamanioPagina = 5;
  filtro = '';

  ngOnInit(): void {
    this.listar();
  }

 listar(): void {

  const consulta = {
    pageNumber: this.paginaActual + 1,
    pageSize: this.tamanioPagina,
    nombreUsuario: this.filtro || undefined,
    correo: this.filtro || undefined,
    rol: this.filtro || undefined
  };

  this.usuarioServices.listarPaginado(consulta).subscribe({

    next: (respuesta) => {

      this.dataSource.data = respuesta.items;

      this.totalRegistros = respuesta.totalCount;

      this.paginaActual = respuesta.pageNumber - 1;

      this.tamanioPagina = respuesta.pageSize;

    },

    error: () => {
      this.mensaje('Error al cargar los usuarios');
    }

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

    const dialogRef = this.dialog.open(UsuarioForm, {
      width: '550px',
      disableClose: true,
      data: null
    });

    dialogRef.afterClosed().subscribe(resultado => {

      if (resultado) {

        this.usuarioServices.registrar(resultado).subscribe({
          next: () => {
            this.mensaje('usuario registrado correctamente');
            this.paginaActual = 0;
            this.listar();
          },
          error: () => {
            this.mensaje('Error al registrar el usuario');
          }
        });

      }

    });

  }

  editar(usuario: Usuario): void {

    const dialogRef = this.dialog.open(UsuarioForm, {
      width: '550px',
      disableClose: true,
      data: usuario
    });

    dialogRef.afterClosed().subscribe(resultado => {

      if (resultado) {

        this.usuarioServices.actualizar(usuario.id, resultado).subscribe({
          next: () => {
            this.mensaje('usuario actualizado correctamente');
            this.listar();
          },
          error: () => {
            this.mensaje('Error al actualizar el usuario');
          }
        });

      }

    });

  }

  eliminar(usuario: Usuario): void {

    const dialogRef = this.dialog.open(ConfirmarDialog, {
      width: '400px',
      disableClose: true
    });

    dialogRef.afterClosed().subscribe(confirmado => {

      if (confirmado) {

        this.usuarioServices.eliminar(usuario.id).subscribe({
          next: () => {
            this.mensaje('Usuario eliminado correctamente');
            this.listar();
          },
          error: () => {
            this.mensaje('Error al eliminar el usuario');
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
