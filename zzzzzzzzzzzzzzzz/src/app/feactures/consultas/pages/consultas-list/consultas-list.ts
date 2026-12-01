
import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatPaginatorModule, PageEvent } from '@angular/material/paginator';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';

import { ConsultaServices } from '../../services/consulta-services';
import { Consulta } from '../../models/consulta';
import { ConsultaQuery } from '../../models/consulta-query';
import { FormsModule } from '@angular/forms';
import { MatIconModule } from '@angular/material/icon';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { TratamientosDialog } from '../tratamientos-dialog/tratamientos-dialog';
import { Router } from '@angular/router';
import { ConfirmarDialog } from '../../../usuarios/pages/confirmar-dialog/confirmar-dialog';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-consulta-list',
  imports: [
  CommonModule,
  FormsModule,
  MatTableModule,
  MatPaginatorModule,
  MatFormFieldModule,
  MatInputModule,
  MatButtonModule,
  MatIconModule,
  MatDialogModule
],
  templateUrl: './consultas-list.html',
styleUrl: './consultas-list.css'
})
export class ConsultasList implements OnInit {

  private consultaService = inject(ConsultaServices);
  private dialog = inject(MatDialog);
  private router = inject(Router);
  private snackBar = inject(MatSnackBar);
  
  columnas: string[] = [
    'id',
    'mascotaNombre',
    'veterinarioNombre',
    'fechaConsulta',
    'motivo',
    'diagnostico',
    'costo',
    'acciones'
  ];

  dataSource = new MatTableDataSource<Consulta>([]);

  totalRegistros = 0;
  paginaActual = 0;
  tamanioPagina = 5;
  filtro = '';

  ngOnInit(): void {
    this.listar();
  }

  listar(): void {

    const consulta: ConsultaQuery = {
  pageNumber: this.paginaActual + 1,
  pageSize: this.tamanioPagina,
  mascotaNombre: this.filtro || undefined,
  veterinarioNombre: this.filtro || undefined
};

    this.consultaService.listarPaginado(consulta).subscribe({

      next: (respuesta) => {
        this.dataSource.data = respuesta.items;
        this.totalRegistros = respuesta.totalCount;
        this.paginaActual = respuesta.pageNumber - 1;
        this.tamanioPagina = respuesta.pageSize;
      },

      error: (error) => {
        console.error('Error al cargar consultas', error);
      }

    });
  }

  irNuevaConsulta(): void {
  this.router.navigate(['/consultas/nueva']);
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

  verTratamientos(consulta: Consulta): void {
  this.dialog.open(TratamientosDialog, {
    width: '800px',
    data: {
      ...consulta,
      consultaId: consulta.id
    }
  });
}

 // ELIMINAR Consulta
  eliminar(consulta: Consulta): void {

    const dialogRef = this.dialog.open(ConfirmarDialog, {
      width: '400px',
      disableClose: true
    });

    dialogRef.afterClosed().subscribe(confirmado => {

      if (confirmado) {

        this.consultaService.eliminar(consulta.id).subscribe({

          next: () => {

            this.mensaje('Consulta eliminada correctamente');

            this.listar();

          },

          error: () => {
            this.mensaje('Error al eliminar la consulta');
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
