import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService } from '../../core/services/api.service';
import { DashboardResumen } from '../../core/models/cantolao.models';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="dash-header">
      <div>
        <span class="eyebrow">TELEMETRÍA OPERATIVA</span>
        <h1>Dashboard General</h1>
      </div>
      <span class="live-badge">Sincronizado con BD</span>
    </div>

    <div *ngIf="loading" class="card">Cargando indicadores...</div>
    <div *ngIf="error" class="alert alert-error">{{ error }}</div>

    <ng-container *ngIf="data">
      <div class="kpi-grid">
        <div class="kpi-card">
          <div class="kpi-top">
            <span class="kpi-label">ALUMNOS</span>
            <span class="kpi-dot blue"></span>
          </div>
          <strong class="kpi-value">{{ data.totalAlumnos }}</strong>
          <div class="kpi-meta">
            <span>Activos: <b>{{ data.alumnosActivos }}</b></span>
            <span>Inactivos: <b>{{ data.alumnosInactivos }}</b></span>
          </div>
        </div>

        <div class="kpi-card">
          <div class="kpi-top">
            <span class="kpi-label">CATEGORÍAS</span>
            <span class="kpi-dot slate"></span>
          </div>
          <strong class="kpi-value">{{ data.totalCategorias }}</strong>
          <div class="kpi-meta">
            <span>Activas: <b>{{ data.categoriasActivas }}</b></span>
            <span>Inactivas: <b>{{ data.categoriasInactivas }}</b></span>
          </div>
        </div>

        <div class="kpi-card">
          <div class="kpi-top">
            <span class="kpi-label">INSCRIPCIONES</span>
            <span class="kpi-dot emerald"></span>
          </div>
          <strong class="kpi-value">{{ data.totalInscripciones }}</strong>
          <div class="kpi-meta">
            <span>Activas: <b>{{ data.inscripcionesActivas }}</b></span>
            <span>Finalizadas: <b>{{ data.inscripcionesFinalizadas }}</b></span>
          </div>
        </div>

        <div class="kpi-card kpi-accent">
          <div class="kpi-top">
            <span class="kpi-label">INGRESOS REGISTRADOS</span>
            <span class="kpi-dot gold"></span>
          </div>
          <strong class="kpi-value">S/ {{ data.ingresosRegistrados | number:'1.2-2' }}</strong>
          <div class="kpi-meta">
            <span>Pagados: <b>{{ data.pagosRealizados }}</b></span>
            <span>Pendientes: <b>{{ data.pagosPendientes }}</b></span>
          </div>
        </div>

        <div class="kpi-card">
          <div class="kpi-top">
            <span class="kpi-label">SOLICITUDES PRUEBA</span>
            <span class="kpi-dot amber"></span>
          </div>
          <strong class="kpi-value">{{ data.totalSolicitudes }}</strong>
          <div class="kpi-meta">
            <span>Pendientes: <b>{{ data.solicitudesPendientes }}</b></span>
            <span>Atendidas: <b>{{ data.solicitudesAtendidas }}</b></span>
          </div>
        </div>
      </div>

      <div class="recent-grid">
        <div class="panel-card">
          <div class="panel-head">
            <h3>Últimos Alumnos Registrados</h3>
            <span class="count-tag">{{ data.ultimosAlumnos.length }}</span>
          </div>
          <div class="list-item" *ngFor="let a of data.ultimosAlumnos">
            <div>
              <strong>{{ a.nombres }} {{ a.apellidos }}</strong>
              <small>Doc: {{ a.documentoIdentidad }}</small>
            </div>
            <span class="badge" [ngClass]="a.activo ? 'badge-success' : 'badge-danger'">
              {{ a.activo ? 'Activo' : 'Inactivo' }}
            </span>
          </div>
          <p *ngIf="!data.ultimosAlumnos.length" class="empty">Sin registros aún.</p>
        </div>

        <div class="panel-card">
          <div class="panel-head">
            <h3>Últimos Pagos</h3>
            <span class="count-tag">{{ data.ultimosPagos.length }}</span>
          </div>
          <div class="list-item" *ngFor="let p of data.ultimosPagos">
            <div>
              <strong>{{ p.alumnoNombreCompleto }}</strong>
              <small>{{ p.concepto }} · {{ p.metodoPago }}</small>
            </div>
            <div style="text-align: right;">
              <strong style="display: block;">S/ {{ p.monto | number:'1.2-2' }}</strong>
              <span class="badge" [ngClass]="p.estado === 'PAGADO' ? 'badge-success' : (p.estado === 'PENDIENTE' ? 'badge-warning' : 'badge-danger')">
                {{ p.estado }}
              </span>
            </div>
          </div>
          <p *ngIf="!data.ultimosPagos.length" class="empty">Sin pagos registrados.</p>
        </div>

        <div class="panel-card">
          <div class="panel-head">
            <h3>Solicitudes Recientes</h3>
            <span class="count-tag">{{ data.solicitudesRecientes.length }}</span>
          </div>
          <div class="list-item" *ngFor="let s of data.solicitudesRecientes">
            <div>
              <strong>{{ s.nombresAlumno }}</strong>
              <small>{{ s.categoriaNombre }} · {{ s.telefono }}</small>
            </div>
            <span class="badge" [ngClass]="s.estado === 'PENDIENTE' ? 'badge-warning' : (s.estado === 'REALIZADO' ? 'badge-success' : 'badge-info')">
              {{ s.estado }}
            </span>
          </div>
          <p *ngIf="!data.solicitudesRecientes.length" class="empty">Sin solicitudes.</p>
        </div>
      </div>
    </ng-container>
  `,
  styles: [`
    .dash-header {
      display: flex;
      justify-content: space-between;
      align-items: flex-end;
      margin-bottom: 1.5rem;
    }
    .eyebrow {
      display: block;
      font-size: 0.7rem;
      font-weight: 700;
      letter-spacing: 0.12em;
      color: #ca8a04;
      margin-bottom: 0.2rem;
    }
    .dash-header h1 { font-size: 1.65rem; color: #0f172a; }
    .live-badge {
      font-size: 0.75rem;
      font-weight: 600;
      padding: 0.3rem 0.75rem;
      border-radius: 9999px;
      background: #ecfdf5;
      color: #047857;
      border: 1px solid #a7f3d0;
    }

    .kpi-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(215px, 1fr));
      gap: 1rem;
      margin-bottom: 1.5rem;
    }
    .kpi-card {
      background: #ffffff;
      border: 1px solid #e2e8f0;
      border-radius: 0.75rem;
      padding: 1.25rem;
      box-shadow: 0 1px 2px rgba(15, 23, 42, 0.04);
    }
    .kpi-accent {
      background: linear-gradient(135deg, #0f172a, #1e293b);
      color: #ffffff;
      border-color: #1e293b;
    }
    .kpi-accent .kpi-label,
    .kpi-accent .kpi-meta { color: #94a3b8; }
    .kpi-accent .kpi-value { color: #ffffff; }
    .kpi-accent .kpi-meta b { color: #f8fafc; }

    .kpi-top { display: flex; justify-content: space-between; align-items: center; }
    .kpi-label { font-size: 0.72rem; font-weight: 700; letter-spacing: 0.08em; color: #64748b; }
    .kpi-dot { width: 8px; height: 8px; border-radius: 9999px; }
    .kpi-dot.blue { background: #eab308; }
    .kpi-dot.slate { background: #64748b; }
    .kpi-dot.emerald { background: #10b981; }
    .kpi-dot.gold { background: #facc15; }
    .kpi-dot.amber { background: #f59e0b; }

    .kpi-value {
      display: block;
      font-size: 1.85rem;
      font-weight: 800;
      color: #0f172a;
      margin: 0.5rem 0;
      font-variant-numeric: tabular-nums;
    }
    .kpi-meta {
      display: flex;
      justify-content: space-between;
      font-size: 0.8rem;
      color: #64748b;
    }
    .kpi-meta b { color: #334155; }

    .recent-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1.25rem; }
    .panel-card {
      background: #ffffff;
      border: 1px solid #e2e8f0;
      border-radius: 0.75rem;
      padding: 1.25rem;
      box-shadow: 0 1px 2px rgba(15, 23, 42, 0.04);
    }
    .panel-head {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 0.85rem;
      padding-bottom: 0.65rem;
      border-bottom: 1px solid #f1f5f9;
    }
    .panel-head h3 { font-size: 0.98rem; color: #0f172a; }
    .count-tag {
      font-size: 0.75rem;
      font-weight: 700;
      padding: 0.15rem 0.55rem;
      border-radius: 9999px;
      background: #f1f5f9;
      color: #475569;
    }
    .list-item {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 0.75rem;
      padding: 0.65rem 0;
      border-bottom: 1px solid #f1f5f9;
    }
    .list-item:last-child { border-bottom: none; }
    .list-item strong { display: block; font-size: 0.88rem; color: #0f172a; }
    .list-item small { font-size: 0.78rem; color: #64748b; }
    .empty { color: #64748b; font-size: 0.88rem; }

    @media (max-width: 1024px) { .recent-grid { grid-template-columns: 1fr; } }
  `]
})
export class DashboardComponent implements OnInit {
  data?: DashboardResumen;
  loading = true;
  error = '';

  constructor(private api: ApiService) {}

  ngOnInit(): void {
    this.api.getDashboard().subscribe({
      next: (res) => {
        this.data = res;
        this.loading = false;
      },
      error: () => {
        this.error = 'No se pudo cargar el resumen del dashboard.';
        this.loading = false;
      }
    });
  }
}
