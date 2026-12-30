import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../core/services/api.service';
import { Categoria } from '../../core/models/cantolao.models';

@Component({
  selector: 'app-admin-categorias',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="header-row">
      <h1>Gestión de Categorías</h1>
      <button class="btn btn-primary" (click)="abrirNuevo()">+ Nueva Categoría</button>
    </div>

    <div *ngIf="mensaje" class="alert alert-success">{{ mensaje }}</div>
    <div *ngIf="error" class="alert alert-error">{{ error }}</div>

    <div class="card" style="margin-bottom: 1.25rem;" *ngIf="mostrarForm">
      <h3>{{ editandoId ? 'Editar Categoría' : 'Registrar Categoría' }}</h3>
      <form (ngSubmit)="guardar()" #f="ngForm" class="form-grid">
        <div class="form-group">
          <label>Nombre *</label>
          <input name="nombre" class="form-control" required [(ngModel)]="form.nombre" placeholder="Ej. Sub-8">
        </div>
        <div class="form-group">
          <label>Edad mínima *</label>
          <input name="edadMin" type="number" class="form-control" required [(ngModel)]="form.edadMin">
        </div>
        <div class="form-group">
          <label>Edad máxima *</label>
          <input name="edadMax" type="number" class="form-control" required [(ngModel)]="form.edadMax">
        </div>
        <div class="form-group">
          <label>Rango edad (texto) *</label>
          <input name="rangoEdad" class="form-control" required [(ngModel)]="form.rangoEdad" placeholder="Ej. 6–8">
        </div>
        <div class="form-group">
          <label>Mensualidad (S/) *</label>
          <input name="mensualidad" type="number" step="0.01" class="form-control" required [(ngModel)]="form.mensualidad">
        </div>
        <div class="form-group">
          <label>Costo inscripción (S/) *</label>
          <input name="costoInscripcion" type="number" step="0.01" class="form-control" required [(ngModel)]="form.costoInscripcion">
        </div>
        <div class="form-group">
          <label>Bloque *</label>
          <select name="bloque" class="form-control" required [(ngModel)]="form.bloque">
            <option value="BABY">BABY</option>
            <option value="INTERMEDIO">INTERMEDIO</option>
            <option value="MAYORES">MAYORES</option>
          </select>
        </div>
        <div class="form-group">
          <label>Capacidad referencia</label>
          <input name="capacidadReferencia" type="number" class="form-control" [(ngModel)]="form.capacidadReferencia">
        </div>
        <div class="form-group" style="grid-column: 1 / -1;">
          <label>Descripción</label>
          <input name="descripcion" class="form-control" [(ngModel)]="form.descripcion">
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
            <th>Edad</th>
            <th>Bloque</th>
            <th>Mensualidad</th>
            <th>Inscripción</th>
            <th>Estado</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          <tr *ngFor="let c of categorias">
            <td><strong>{{ c.nombre }}</strong></td>
            <td>{{ c.rangoEdad }} años</td>
            <td><span class="badge badge-neutral">{{ c.bloque }}</span></td>
            <td>S/ {{ c.mensualidad | number:'1.2-2' }}</td>
            <td>S/ {{ c.costoInscripcion | number:'1.2-2' }}</td>
            <td>
              <span class="badge" [ngClass]="c.activo ? 'badge-success' : 'badge-danger'">
                {{ c.activo ? 'Activa' : 'Inactiva' }}
              </span>
            </td>
            <td class="actions">
              <button class="btn btn-outline btn-sm" (click)="editar(c)">Editar</button>
              <button class="btn btn-sm" [ngClass]="c.activo ? 'btn-danger' : 'btn-success'"
                      (click)="toggleEstado(c)">
                {{ c.activo ? 'Desactivar' : 'Activar' }}
              </button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  `,
  styles: [`
    .header-row { display: flex; justify-content: space-between; align-items: center; margin-bottom: 1.25rem; }
    .form-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 1rem; margin-top: 1rem; }
    .form-actions { grid-column: 1 / -1; display: flex; gap: 0.75rem; }
    .actions { display: flex; gap: 0.4rem; }
    @media (max-width: 900px) { .form-grid { grid-template-columns: 1fr; } }
  `]
})
export class AdminCategoriasComponent implements OnInit {
  categorias: Categoria[] = [];
  mostrarForm = false;
  editandoId?: number;
  form: Partial<Categoria> = {};
  mensaje = '';
  error = '';

  constructor(private api: ApiService) {}

  ngOnInit(): void {
    this.cargar();
  }

  cargar(): void {
    this.api.getCategoriasAdmin().subscribe({
      next: (data) => (this.categorias = data),
      error: () => (this.error = 'Error al cargar categorías.')
    });
  }

  abrirNuevo(): void {
    this.editandoId = undefined;
    this.form = { bloque: 'BABY', activo: true, costoInscripcion: 50 };
    this.mostrarForm = true;
    this.error = '';
    this.mensaje = '';
  }

  editar(c: Categoria): void {
    this.editandoId = c.id;
    this.form = { ...c };
    this.mostrarForm = true;
    this.error = '';
    this.mensaje = '';
  }

  guardar(): void {
    this.error = '';
    const obs = this.editandoId
      ? this.api.actualizarCategoria(this.editandoId, this.form)
      : this.api.crearCategoria(this.form);

    obs.subscribe({
      next: () => {
        this.mensaje = this.editandoId ? 'Categoría actualizada.' : 'Categoría creada.';
        this.mostrarForm = false;
        this.cargar();
      },
      error: (err) => {
        this.error = err?.error?.message || 'Error al guardar categoría.';
      }
    });
  }

  toggleEstado(c: Categoria): void {
    this.api.cambiarEstadoCategoria(c.id, !c.activo).subscribe({
      next: () => {
        this.mensaje = `Categoría ${!c.activo ? 'activada' : 'desactivada'}.`;
        this.cargar();
      },
      error: () => (this.error = 'No se pudo cambiar el estado.')
    });
  }
}
