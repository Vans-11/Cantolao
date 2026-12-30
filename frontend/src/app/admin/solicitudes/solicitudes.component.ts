import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../core/services/api.service';
import { EstadoSolicitud, SolicitudClase } from '../../core/models/cantolao.models';

@Component({
  selector: 'app-admin-solicitudes',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <h1 style="margin-bottom: 1.25rem;">Solicitudes de Clase Gratuita</h1>

    <div *ngIf="mensaje" class="alert alert-success">{{ mensaje }}</div>
    <div *ngIf="error" class="alert alert-error">{{ error }}</div>

    <div class="table-wrapper">
      <table>
        <thead>
          <tr>
            <th>Alumno</th>
            <th>Categoría</th>
            <th>Apoderado</th>
            <th>Teléfono</th>
            <th>Fecha Solicitud</th>
            <th>Estado</th>
            <th>Cambiar Estado</th>
          </tr>
        </thead>
        <tbody>
          <tr *ngFor="let s of solicitudes">
            <td><strong>{{ s.nombresAlumno }}</strong></td>
            <td>{{ s.categoriaNombre }}</td>
            <td>{{ s.nombreApoderado }}</td>
            <td>
              <a [href]="'https://wa.me/51' + s.telefono" target="_blank" rel="noopener" style="color: var(--cantolao-green); font-weight: 600;">
                {{ s.telefono }}
              </a>
            </td>
            <td>{{ s.fechaSolicitud | date:'dd/MM/yyyy HH:mm' }}</td>
            <td>
              <span class="badge"
                    [ngClass]="s.estado === 'PENDIENTE' ? 'badge-warning' : (s.estado === 'REALIZADO' ? 'badge-success' : 'badge-info')">
                {{ s.estado }}
              </span>
            </td>
            <td>
              <select class="form-control" [ngModel]="s.estado" (ngModelChange)="cambiarEstado(s, $event)">
                <option *ngFor="let est of estados" [value]="est">{{ est }}</option>
              </select>
            </td>
          </tr>
          <tr *ngIf="solicitudes.length === 0">
            <td colspan="7" style="text-align: center; color: var(--cantolao-muted);">No hay solicitudes registradas.</td>
          </tr>
        </tbody>
      </table>
    </div>
  `
})
export class AdminSolicitudesComponent implements OnInit {
  solicitudes: SolicitudClase[] = [];
  estados: EstadoSolicitud[] = ['PENDIENTE', 'CONTACTADO', 'PROGRAMADO', 'REALIZADO', 'CANCELADO', 'NO_ASISTIO'];
  mensaje = '';
  error = '';

  constructor(private api: ApiService) {}

  ngOnInit(): void {
    this.cargar();
  }

  cargar(): void {
    this.api.getSolicitudes().subscribe({
      next: (data) => (this.solicitudes = data),
      error: () => (this.error = 'Error al cargar solicitudes.')
    });
  }

  cambiarEstado(s: SolicitudClase, nuevoEstado: EstadoSolicitud): void {
    this.api.actualizarEstadoSolicitud(s.id, nuevoEstado, s.observacionAdmin).subscribe({
      next: () => {
        this.mensaje = `Solicitud de ${s.nombresAlumno} actualizada a ${nuevoEstado}.`;
        this.cargar();
      },
      error: () => (this.error = 'No se pudo actualizar el estado de la solicitud.')
    });
  }
}
