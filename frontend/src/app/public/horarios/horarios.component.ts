import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../core/services/api.service';
import { Horario } from '../../core/models/cantolao.models';

@Component({
  selector: 'app-horarios',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <section class="page-header">
      <div class="container">
        <h1>Horarios de Entrenamiento</h1>
        <p>Consulta los días, horarios y sede de entrenamiento por categoría y bloque.</p>
      </div>
    </section>

    <section class="container page-body">
      <div class="cap-grid">
        <div class="card">
          <span class="badge badge-warning">BABY</span>
          <p style="margin-top: 0.5rem;">Referencia: ~10 alumnos por grupo</p>
        </div>
        <div class="card">
          <span class="badge badge-info">INTERMEDIO</span>
          <p style="margin-top: 0.5rem;">Referencia: ~18–20 alumnos por grupo</p>
        </div>
        <div class="card">
          <span class="badge badge-success">MAYORES</span>
          <p style="margin-top: 0.5rem;">Referencia: ~20–23 alumnos por grupo</p>
        </div>
      </div>

      <div class="filter-bar">
        <label for="bloqueFilter">Filtrar por bloque:</label>
        <select id="bloqueFilter" class="form-control" style="max-width: 240px;" [(ngModel)]="bloqueFiltro">
          <option value="">Todos los bloques</option>
          <option value="BABY">BABY</option>
          <option value="INTERMEDIO">INTERMEDIO</option>
          <option value="MAYORES">MAYORES</option>
        </select>
      </div>

      <div class="table-wrapper" *ngIf="!loading">
        <table>
          <thead>
            <tr>
              <th>Categoría</th>
              <th>Bloque</th>
              <th>Días de entrenamiento</th>
              <th>Horario</th>
              <th>Lugar</th>
            </tr>
          </thead>
          <tbody>
            <tr *ngFor="let h of horariosFiltrados()">
              <td><strong>{{ h.categoriaNombre }}</strong></td>
              <td><span class="badge badge-neutral">{{ h.bloque }}</span></td>
              <td>{{ h.diaSemana }}</td>
              <td>{{ h.horaInicio.slice(0,5) }} – {{ h.horaFin.slice(0,5) }}</td>
              <td>{{ h.lugar }}</td>
            </tr>
            <tr *ngIf="horariosFiltrados().length === 0">
              <td colspan="5" style="text-align: center; color: var(--cantolao-muted);">
                No hay horarios disponibles para el filtro seleccionado.
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>
  `,
  styles: [`
    .page-header { background: var(--cantolao-dark); color: #fff; padding: 3rem 0; }
    .page-header h1 { font-size: 2.2rem; margin-bottom: 0.4rem; }
    .page-header p { color: #cbd5e1; }
    .page-body { padding: 3rem 1.25rem; }
    .cap-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1rem; margin-bottom: 1.5rem; }
    .filter-bar { display: flex; align-items: center; gap: 1rem; margin-bottom: 1.25rem; font-weight: 600; }
    @media (max-width: 768px) { .cap-grid { grid-template-columns: 1fr; } }
  `]
})
export class HorariosComponent implements OnInit {
  horarios: Horario[] = [];
  bloqueFiltro = '';
  loading = true;

  constructor(private api: ApiService) {}

  ngOnInit(): void {
    this.api.getPublicHorarios().subscribe({
      next: (data) => {
        this.horarios = data;
        this.loading = false;
      },
      error: () => {
        this.loading = false;
      }
    });
  }

  horariosFiltrados(): Horario[] {
    if (!this.bloqueFiltro) return this.horarios;
    return this.horarios.filter(h => h.bloque === this.bloqueFiltro);
  }
}
