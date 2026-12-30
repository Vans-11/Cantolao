import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../core/services/api.service';
import { Alumno } from '../../core/models/cantolao.models';

@Component({
  selector: 'app-admin-alumnos',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="header-row">
      <h1>Gestión de Alumnos</h1>
      <button class="btn btn-primary" (click)="abrirNuevo()">+ Registrar Alumno</button>
    </div>

    <div *ngIf="mensaje" class="alert alert-success">{{ mensaje }}</div>
    <div *ngIf="error" class="alert alert-error">{{ error }}</div>

    <div class="card" style="margin-bottom: 1.25rem;" *ngIf="mostrarForm">
      <h3>{{ editandoId ? 'Editar Alumno' : 'Registrar Nuevo Alumno' }}</h3>
      <form (ngSubmit)="guardar()" #f="ngForm" class="form-grid">
        <div class="form-group">
          <label>Nombres *</label>
          <input name="nombres" class="form-control" required [(ngModel)]="form.nombres">
        </div>
        <div class="form-group">
          <label>Apellidos *</label>
          <input name="apellidos" class="form-control" required [(ngModel)]="form.apellidos">
        </div>
        <div class="form-group">
          <label>Fecha de nacimiento *</label>
          <input name="fechaNacimiento" type="date" class="form-control" required [(ngModel)]="form.fechaNacimiento">
        </div>
        <div class="form-group">
          <label>Documento de identidad *</label>
          <input name="documentoIdentidad" class="form-control" required [(ngModel)]="form.documentoIdentidad">
        </div>
        <div class="form-group">
          <label>Nombre del apoderado *</label>
          <input name="nombreApoderado" class="form-control" required [(ngModel)]="form.nombreApoderado">
        </div>
        <div class="form-group">
          <label>Teléfono del apoderado *</label>
          <input name="telefonoApoderado" class="form-control" required [(ngModel)]="form.telefonoApoderado">
        </div>
        <div class="form-actions">
          <button type="submit" class="btn btn-primary" [disabled]="f.invalid">Guardar</button>
          <button type="button" class="btn btn-outline" (click)="mostrarForm = false">Cancelar</button>
        </div>
      </form>
    </div>

    <div class="search-bar">
      <input class="form-control" placeholder="Buscar por nombre o documento..." [(ngModel)]="query" (keyup.enter)="cargar()">
      <button class="btn btn-secondary" (click)="cargar()">Buscar</button>
    </div>

    <div class="table-wrapper">
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Alumno</th>
            <th>Nacimiento</th>
            <th>Documento</th>
            <th>Apoderado</th>
            <th>Teléfono</th>
            <th>Registro</th>
            <th>Estado</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          <tr *ngFor="let a of alumnos">
            <td>{{ a.id }}</td>
            <td><strong>{{ a.nombres }} {{ a.apellidos }}</strong></td>
            <td>{{ a.fechaNacimiento }}</td>
            <td>{{ a.documentoIdentidad }}</td>
            <td>{{ a.nombreApoderado }}</td>
            <td>{{ a.telefonoApoderado }}</td>
            <td>{{ a.fechaRegistro }}</td>
            <td>
              <span class="badge" [ngClass]="a.activo ? 'badge-success' : 'badge-danger'">
                {{ a.activo ? 'Activo' : 'Inactivo' }}
              </span>
            </td>
            <td class="actions">
              <button class="btn btn-outline btn-sm" (click)="editar(a)">Editar</button>
              <button class="btn btn-sm" [ngClass]="a.activo ? 'btn-danger' : 'btn-success'"
                      (click)="toggleEstado(a)">
                {{ a.activo ? 'Desactivar' : 'Activar' }}
              </button>
            </td>
          </tr>
          <tr *ngIf="alumnos.length === 0">
            <td colspan="9" style="text-align: center; color: var(--cantolao-muted);">No hay alumnos registrados.</td>
          </tr>
        </tbody>
      </table>
    </div>
  `,
  styles: [`
    .header-row { display: flex; justify-content: space-between; align-items: center; margin-bottom: 1.25rem; }
    .search-bar { display: flex; gap: 0.75rem; margin-bottom: 1rem; max-width: 480px; }
    .form-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1rem; margin-top: 1rem; }
    .form-actions { grid-column: 1 / -1; display: flex; gap: 0.75rem; }
    .actions { display: flex; gap: 0.4rem; }
    @media (max-width: 900px) { .form-grid { grid-template-columns: 1fr; } }
  `]
})
export class AdminAlumnosComponent implements OnInit {
  alumnos: Alumno[] = [];
  query = '';
  mostrarForm = false;
  editandoId?: number;
  form: Partial<Alumno> = {};
  mensaje = '';
  error = '';

  constructor(private api: ApiService) {}

  ngOnInit(): void {
    this.cargar();
  }

  cargar(): void {
    this.api.getAlumnos(this.query).subscribe({
      next: (data) => (this.alumnos = data),
      error: () => (this.error = 'Error al cargar alumnos.')
    });
  }

  abrirNuevo(): void {
    this.editandoId = undefined;
    this.form = { activo: true };
    this.mostrarForm = true;
    this.error = '';
    this.mensaje = '';
  }

  editar(a: Alumno): void {
    this.editandoId = a.id;
    this.form = { ...a };
    this.mostrarForm = true;
    this.error = '';
    this.mensaje = '';
  }

  guardar(): void {
    this.error = '';
    const obs = this.editandoId
      ? this.api.actualizarAlumno(this.editandoId, this.form)
      : this.api.crearAlumno(this.form);

    obs.subscribe({
      next: () => {
        this.mensaje = this.editandoId ? 'Alumno actualizado.' : 'Alumno registrado.';
        this.mostrarForm = false;
        this.cargar();
      },
      error: (err) => {
        this.error = err?.error?.message || 'Error al guardar alumno.';
      }
    });
  }

  toggleEstado(a: Alumno): void {
    this.api.cambiarEstadoAlumno(a.id, !a.activo).subscribe({
      next: () => {
        this.mensaje = `Alumno ${!a.activo ? 'activado' : 'desactivado'}.`;
        this.cargar();
      },
      error: () => (this.error = 'No se pudo cambiar el estado del alumno.')
    });
  }
}
