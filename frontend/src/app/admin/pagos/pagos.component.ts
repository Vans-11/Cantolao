import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../core/services/api.service';
import { EstadoPago, Inscripcion, Pago } from '../../core/models/cantolao.models';

@Component({
  selector: 'app-admin-pagos',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="header-row">
      <h1>Gestión de Pagos</h1>
      <button class="btn btn-primary" (click)="abrirNuevo()">+ Registrar Pago</button>
    </div>

    <div *ngIf="mensaje" class="alert alert-success">{{ mensaje }}</div>
    <div *ngIf="error" class="alert alert-error">{{ error }}</div>

    <div class="card" style="margin-bottom: 1.25rem;" *ngIf="mostrarForm">
      <h3>Registrar Pago Manual</h3>
      <form (ngSubmit)="guardar()" #f="ngForm" class="form-grid">
        <div class="form-group">
          <label>Inscripción (Alumno - Categoría) *</label>
          <select name="inscripcionId" class="form-control" required [(ngModel)]="form.inscripcionId">
            <option *ngFor="let i of inscripciones" [ngValue]="i.id">
              #{{ i.id }} - {{ i.alumnoNombreCompleto }} ({{ i.categoriaNombre }})
            </option>
          </select>
        </div>
        <div class="form-group">
          <label>Concepto *</label>
          <select name="concepto" class="form-control" required [(ngModel)]="form.concepto">
            <option value="MENSUALIDAD">MENSUALIDAD</option>
            <option value="INSCRIPCION">INSCRIPCION</option>
          </select>
        </div>
        <div class="form-group">
          <label>Monto (S/) *</label>
          <input name="monto" type="number" step="0.01" class="form-control" required [(ngModel)]="form.monto">
        </div>
        <div class="form-group">
          <label>Mes *</label>
          <input name="mes" type="number" min="1" max="12" class="form-control" required [(ngModel)]="form.mes">
        </div>
        <div class="form-group">
          <label>Año *</label>
          <input name="anio" type="number" class="form-control" required [(ngModel)]="form.anio">
        </div>
        <div class="form-group">
          <label>Método de pago *</label>
          <select name="metodoPago" class="form-control" required [(ngModel)]="form.metodoPago">
            <option value="YAPE">Yape</option>
            <option value="PLIN">Plin</option>
            <option value="TRANSFERENCIA">Transferencia bancaria</option>
            <option value="EFECTIVO">Efectivo</option>
          </select>
        </div>
        <div class="form-group">
          <label>Estado *</label>
          <select name="estado" class="form-control" required [(ngModel)]="form.estado">
            <option value="PAGADO">PAGADO</option>
            <option value="PENDIENTE">PENDIENTE</option>
            <option value="VENCIDO">VENCIDO</option>
          </select>
        </div>
        <div class="form-group">
          <label>Observación</label>
          <input name="observacion" class="form-control" [(ngModel)]="form.observacion">
        </div>
        <div class="form-actions">
          <button type="submit" class="btn btn-primary" [disabled]="f.invalid">Guardar Pago</button>
          <button type="button" class="btn btn-outline" (click)="mostrarForm = false">Cancelar</button>
        </div>
      </form>
    </div>

    <div class="table-wrapper">
      <table>
        <thead>
          <tr>
            <th>Alumno</th>
            <th>Categoría</th>
            <th>Concepto</th>
            <th>Periodo</th>
            <th>Monto</th>
            <th>Método</th>
            <th>Fecha Pago</th>
            <th>Estado</th>
            <th>Acción</th>
          </tr>
        </thead>
        <tbody>
          <tr *ngFor="let p of pagos">
            <td><strong>{{ p.alumnoNombreCompleto }}</strong></td>
            <td>{{ p.categoriaNombre }}</td>
            <td>{{ p.concepto }}</td>
            <td>{{ p.mes }}/{{ p.anio }}</td>
            <td><strong>S/ {{ p.monto | number:'1.2-2' }}</strong></td>
            <td>{{ p.metodoPago }}</td>
            <td>{{ p.fechaPago || '—' }}</td>
            <td>
              <span class="badge"
                    [ngClass]="p.estado === 'PAGADO' ? 'badge-success' : (p.estado === 'PENDIENTE' ? 'badge-warning' : 'badge-danger')">
                {{ p.estado }}
              </span>
            </td>
            <td>
              <button *ngIf="p.estado !== 'PAGADO'" class="btn btn-success btn-sm" (click)="marcarPagado(p)">
                Marcar Pagado
              </button>
            </td>
          </tr>
          <tr *ngIf="pagos.length === 0">
            <td colspan="9" style="text-align: center; color: var(--cantolao-muted);">No hay pagos registrados.</td>
          </tr>
        </tbody>
      </table>
    </div>
  `,
  styles: [`
    .header-row { display: flex; justify-content: space-between; align-items: center; margin-bottom: 1.25rem; }
    .form-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 1rem; margin-top: 1rem; }
    .form-actions { grid-column: 1 / -1; display: flex; gap: 0.75rem; }
    @media (max-width: 900px) { .form-grid { grid-template-columns: 1fr; } }
  `]
})
export class AdminPagosComponent implements OnInit {
  pagos: Pago[] = [];
  inscripciones: Inscripcion[] = [];
  mostrarForm = false;
  form: Partial<Pago> = {};
  mensaje = '';
  error = '';

  constructor(private api: ApiService) {}

  ngOnInit(): void {
    this.cargar();
    this.api.getInscripciones().subscribe(i => (this.inscripciones = i));
  }

  cargar(): void {
    this.api.getPagos().subscribe({
      next: (data) => (this.pagos = data),
      error: () => (this.error = 'Error al cargar pagos.')
    });
  }

  abrirNuevo(): void {
    const now = new Date();
    this.form = {
      inscripcionId: this.inscripciones[0]?.id,
      concepto: 'MENSUALIDAD',
      monto: 130,
      mes: now.getMonth() + 1,
      anio: now.getFullYear(),
      metodoPago: 'YAPE',
      estado: 'PAGADO'
    };
    this.mostrarForm = true;
    this.error = '';
    this.mensaje = '';
  }

  guardar(): void {
    this.error = '';
    this.api.crearPago(this.form).subscribe({
      next: () => {
        this.mensaje = 'Pago registrado correctamente.';
        this.mostrarForm = false;
        this.cargar();
      },
      error: (err) => {
        this.error = err?.error?.message || 'Error al registrar pago.';
      }
    });
  }

  marcarPagado(p: Pago): void {
    this.api.actualizarEstadoPago(p.id, 'PAGADO' as EstadoPago, p.observacion).subscribe({
      next: () => {
        this.mensaje = 'Pago actualizado a PAGADO.';
        this.cargar();
      },
      error: () => (this.error = 'No se pudo actualizar el pago.')
    });
  }
}
