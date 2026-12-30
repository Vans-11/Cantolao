import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../core/services/api.service';
import { Alumno, Categoria, Inscripcion } from '../../core/models/cantolao.models';

@Component({
  selector: 'app-admin-inscripciones',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="header-row">
      <h1>Gestión de Inscripciones</h1>
      <button class="btn btn-primary" (click)="abrirNuevo()">+ Nueva Inscripción</button>
    </div>

    <div *ngIf="mensaje" class="alert alert-success">{{ mensaje }}</div>
    <div *ngIf="error" class="alert alert-error">{{ error }}</div>

    <div class="card" style="margin-bottom: 1.25rem;" *ngIf="mostrarForm">
      <h3>Registrar Inscripción</h3>
      <form (ngSubmit)="guardar()" #f="ngForm" class="form-grid">
        <div class="form-group">
          <label>Alumno *</label>
          <select name="alumnoId" class="form-control" required [(ngModel)]="form.alumnoId">
            <option *ngFor="let a of alumnos" [ngValue]="a.id">{{ a.nombres }} {{ a.apellidos }} ({{ a.documentoIdentidad }})</option>
          </select>
        </div>
        <div class="form-group">
          <label>Categoría *</label>
          <select name="categoriaId" class="form-control" required [(ngModel)]="form.categoriaId">
            <option *ngFor="let c of categorias" [ngValue]="c.id">{{ c.nombre }} ({{ c.bloque }})</option>
          </select>
        </div>
        <div class="form-group">
          <label>Fecha inicio *</label>
          <input name="fechaInicio" type="date" class="form-control" required [(ngModel)]="form.fechaInicio">
        </div>
        <div class="form-actions">
          <button type="submit" class="btn btn-primary" [disabled]="f.invalid">Registrar Matrícula</button>
          <button type="button" class="btn btn-outline" (click)="mostrarForm = false">Cancelar</button>
        </div>
      </form>
    </div>

    <div class="table-wrapper">
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Alumno</th>
            <th>Documento</th>
            <th>Categoría</th>
            <th>Fecha Inicio</th>
            <th>Fecha Fin</th>
            <th>Estado</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          <tr *ngFor="let i of inscripciones">
            <td>{{ i.id }}</td>
            <td><strong>{{ i.alumnoNombreCompleto }}</strong></td>
            <td>{{ i.alumnoDocumento }}</td>
            <td>{{ i.categoriaNombre }}</td>
            <td>{{ i.fechaInicio }}</td>
            <td>{{ i.fechaFin || '—' }}</td>
            <td>
              <span class="badge" [ngClass]="i.estado === 'ACTIVA' ? 'badge-success' : 'badge-neutral'">
                {{ i.estado }}
              </span>
            </td>
            <td>
              <button *ngIf="i.estado === 'ACTIVA'" class="btn btn-danger btn-sm" (click)="finalizar(i)">
                Finalizar
              </button>
            </td>
          </tr>
          <tr *ngIf="inscripciones.length === 0">
            <td colspan="8" style="text-align: center; color: var(--cantolao-muted);">Sin inscripciones registradas.</td>
          </tr>
        </tbody>
      </table>
    </div>
  `,
  styles: [`
    .header-row { display: flex; justify-content: space-between; align-items: center; margin-bottom: 1.25rem; }
    .form-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1rem; margin-top: 1rem; }
    .form-actions { grid-column: 1 / -1; display: flex; gap: 0.75rem; }
    @media (max-width: 900px) { .form-grid { grid-template-columns: 1fr; } }
  `]
})
export class AdminInscripcionesComponent implements OnInit {
  inscripciones: Inscripcion[] = [];
  alumnos: Alumno[] = [];
  categorias: Categoria[] = [];
  mostrarForm = false;
  form: Partial<Inscripcion> = {};
  mensaje = '';
  error = '';

  constructor(private api: ApiService) {}

  ngOnInit(): void {
    this.cargar();
    this.api.getAlumnos().subscribe(a => (this.alumnos = a.filter(x => x.activo)));
    this.api.getCategoriasAdmin().subscribe(c => (this.categorias = c.filter(x => x.activo)));
  }

  cargar(): void {
    this.api.getInscripciones().subscribe({
      next: (data) => (this.inscripciones = data),
      error: () => (this.error = 'Error al cargar inscripciones.')
    });
  }

  abrirNuevo(): void {
    this.form = {
      alumnoId: this.alumnos[0]?.id,
      categoriaId: this.categorias[0]?.id,
      fechaInicio: new Date().toISOString().slice(0, 10)
    };
    this.mostrarForm = true;
    this.error = '';
    this.mensaje = '';
  }

  guardar(): void {
    this.error = '';
    this.api.crearInscripcion(this.form).subscribe({
      next: () => {
        this.mensaje = 'Inscripción registrada correctamente.';
        this.mostrarForm = false;
        this.cargar();
      },
      error: (err) => {
        this.error = err?.error?.message || 'No se pudo registrar la inscripción.';
      }
    });
  }

  finalizar(i: Inscripcion): void {
    this.api.finalizarInscripcion(i.id).subscribe({
      next: () => {
        this.mensaje = 'Inscripción finalizada.';
        this.cargar();
      },
      error: () => (this.error = 'Error al finalizar la inscripción.')
    });
  }
}
