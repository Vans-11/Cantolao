import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../core/services/api.service';
import { Categoria, Horario } from '../../core/models/cantolao.models';

@Component({
  selector: 'app-admin-horarios',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="header-row">
      <h1>Gestión de Horarios</h1>
      <button class="btn btn-primary" (click)="abrirNuevo()">+ Nuevo Horario</button>
    </div>

    <div *ngIf="mensaje" class="alert alert-success">{{ mensaje }}</div>
    <div *ngIf="error" class="alert alert-error">{{ error }}</div>

    <div class="card" style="margin-bottom: 1.25rem;" *ngIf="mostrarForm">
      <h3>{{ editandoId ? 'Editar Horario' : 'Registrar Horario' }}</h3>
      <form (ngSubmit)="guardar()" #f="ngForm" class="form-grid">
        <div class="form-group">
          <label>Categoría *</label>
          <select name="categoriaId" class="form-control" required [(ngModel)]="form.categoriaId">
            <option *ngFor="let c of categorias" [ngValue]="c.id">{{ c.nombre }} ({{ c.bloque }})</option>
          </select>
        </div>
        <div class="form-group">
          <label>Días de entrenamiento *</label>
          <input name="diaSemana" class="form-control" required [(ngModel)]="form.diaSemana" placeholder="Lunes, miércoles y viernes">
        </div>
        <div class="form-group">
          <label>Hora inicio *</label>
          <input name="horaInicio" type="time" class="form-control" required [(ngModel)]="form.horaInicio">
        </div>
        <div class="form-group">
          <label>Hora fin *</label>
          <input name="horaFin" type="time" class="form-control" required [(ngModel)]="form.horaFin">
        </div>
        <div class="form-group">
          <label>Lugar *</label>
          <input name="lugar" class="form-control" required [(ngModel)]="form.lugar">
        </div>
        <div class="form-actions">
          <button type="submit" class="btn btn-primary" [disabled]="f.invalid">Guardar</button>
          <button type="button" class="btn btn-outline" (click)="mostrarForm = false">Cancelar</button>
        </div>
      </form>
    </div>

    <div class="table-wrapper">
      <table>
        <thead>
          <tr>
            <th>Categoría</th>
            <th>Bloque</th>
            <th>Días</th>
            <th>Horario</th>
            <th>Lugar</th>
            <th>Estado</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          <tr *ngFor="let h of horarios">
            <td><strong>{{ h.categoriaNombre }}</strong></td>
            <td><span class="badge badge-neutral">{{ h.bloque }}</span></td>
            <td>{{ h.diaSemana }}</td>
            <td>{{ h.horaInicio.slice(0,5) }} – {{ h.horaFin.slice(0,5) }}</td>
            <td>{{ h.lugar }}</td>
            <td>
              <span class="badge" [ngClass]="h.activo ? 'badge-success' : 'badge-danger'">
                {{ h.activo ? 'Activo' : 'Inactivo' }}
              </span>
            </td>
            <td class="actions">
              <button class="btn btn-outline btn-sm" (click)="editar(h)">Editar</button>
              <button class="btn btn-sm" [ngClass]="h.activo ? 'btn-danger' : 'btn-success'"
                      (click)="toggleEstado(h)">
                {{ h.activo ? 'Desactivar' : 'Activar' }}
              </button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  `,
  styles: [`
    .header-row { display: flex; justify-content: space-between; align-items: center; margin-bottom: 1.25rem; }
    .form-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1rem; margin-top: 1rem; }
    .form-actions { grid-column: 1 / -1; display: flex; gap: 0.75rem; }
    .actions { display: flex; gap: 0.4rem; }
    @media (max-width: 900px) { .form-grid { grid-template-columns: 1fr; } }
  `]
})
export class AdminHorariosComponent implements OnInit {
  horarios: Horario[] = [];
  categorias: Categoria[] = [];
  mostrarForm = false;
  editandoId?: number;
  form: Partial<Horario> = {};
  mensaje = '';
  error = '';

  constructor(private api: ApiService) {}

  ngOnInit(): void {
    this.cargar();
    this.api.getCategoriasAdmin().subscribe(c => (this.categorias = c));
  }

  cargar(): void {
    this.api.getHorariosAdmin().subscribe({
      next: (data) => (this.horarios = data),
      error: () => (this.error = 'Error al cargar horarios.')
    });
  }

  abrirNuevo(): void {
    this.editandoId = undefined;
    this.form = {
      categoriaId: this.categorias[0]?.id,
      lugar: 'Cancha Principal',
      horaInicio: '16:00',
      horaFin: '17:30',
      activo: true
    };
    this.mostrarForm = true;
    this.error = '';
    this.mensaje = '';
  }

  editar(h: Horario): void {
    this.editandoId = h.id;
    this.form = {
      ...h,
      horaInicio: h.horaInicio.slice(0, 5),
      horaFin: h.horaFin.slice(0, 5)
    };
    this.mostrarForm = true;
    this.error = '';
    this.mensaje = '';
  }

  guardar(): void {
    this.error = '';
    const obs = this.editandoId
      ? this.api.actualizarHorario(this.editandoId, this.form)
      : this.api.crearHorario(this.form);

    obs.subscribe({
      next: () => {
        this.mensaje = this.editandoId ? 'Horario actualizado.' : 'Horario registrado.';
        this.mostrarForm = false;
        this.cargar();
      },
      error: (err) => {
        this.error = err?.error?.message || 'Error al guardar horario.';
      }
    });
  }

  toggleEstado(h: Horario): void {
    this.api.cambiarEstadoHorario(h.id, !h.activo).subscribe({
      next: () => {
        this.mensaje = `Horario ${!h.activo ? 'activado' : 'desactivado'}.`;
        this.cargar();
      },
      error: () => (this.error = 'No se pudo cambiar el estado.')
    });
  }
}
