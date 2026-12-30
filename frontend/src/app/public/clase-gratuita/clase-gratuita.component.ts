import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { ApiService } from '../../core/services/api.service';
import { Categoria } from '../../core/models/cantolao.models';

@Component({
  selector: 'app-clase-gratuita',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <section class="page-header">
      <div class="container">
        <h1>Solicitar Clase Gratuita</h1>
        <p>Agenda una clase de prueba sin compromiso antes de matricular a tu hijo.</p>
      </div>
    </section>

    <section class="container page-body">
      <div class="form-card card">
        <div *ngIf="successMsg" class="alert alert-success">{{ successMsg }}</div>
        <div *ngIf="errorMsg" class="alert alert-error">{{ errorMsg }}</div>

        <form (ngSubmit)="enviarSolicitud()" #f="ngForm">
          <div class="form-group">
            <label for="nombresAlumno">Nombres y apellidos del alumno *</label>
            <input id="nombresAlumno" name="nombresAlumno" class="form-control" required
                   [(ngModel)]="form.nombresAlumno" placeholder="Ej. Mateo Quispe">
          </div>

          <div class="form-group">
            <label for="categoriaId">Categoría de interés *</label>
            <select id="categoriaId" name="categoriaId" class="form-control" required [(ngModel)]="form.categoriaId">
              <option [ngValue]="0" disabled>Selecciona una categoría</option>
              <option *ngFor="let c of categorias" [ngValue]="c.id">
                {{ c.nombre }} ({{ c.rangoEdad }} años - {{ c.bloque }})
              </option>
            </select>
          </div>

          <div class="form-group">
            <label for="nombreApoderado">Nombre del apoderado *</label>
            <input id="nombreApoderado" name="nombreApoderado" class="form-control" required
                   [(ngModel)]="form.nombreApoderado" placeholder="Ej. Carlos Quispe">
          </div>

          <div class="form-group">
            <label for="telefono">Teléfono / WhatsApp *</label>
            <input id="telefono" name="telefono" class="form-control" required
                   [(ngModel)]="form.telefono" placeholder="Ej. 987654321">
          </div>

          <div class="form-group">
            <label for="mensaje">Comentario adicional (opcional)</label>
            <textarea id="mensaje" name="mensaje" rows="3" class="form-control"
                      [(ngModel)]="form.mensaje" placeholder="Horario preferido o consulta"></textarea>
          </div>

          <button type="submit" class="btn btn-primary" [disabled]="submitting || f.invalid || !form.categoriaId" style="width: 100%;">
            {{ submitting ? 'Enviando solicitud...' : 'Enviar Solicitud de Clase Gratuita' }}
          </button>
        </form>

        <p class="nota">
          * Nota: Solicitar una clase gratuita no genera una matrícula automática. Nuestro equipo se comunicará contigo para coordinar la fecha.
        </p>
      </div>
    </section>
  `,
  styles: [`
    .page-header { background: var(--cantolao-dark); color: #fff; padding: 3rem 0; }
    .page-header h1 { font-size: 2.2rem; margin-bottom: 0.4rem; }
    .page-header p { color: #cbd5e1; }
    .page-body { padding: 3rem 1.25rem; }
    .form-card { max-width: 620px; margin: 0 auto; }
    .nota { margin-top: 1rem; font-size: 0.85rem; color: var(--cantolao-muted); }
  `]
})
export class ClaseGratuitaComponent implements OnInit {
  categorias: Categoria[] = [];
  form = {
    nombresAlumno: '',
    categoriaId: 0,
    nombreApoderado: '',
    telefono: '',
    mensaje: ''
  };
  submitting = false;
  successMsg = '';
  errorMsg = '';

  constructor(private api: ApiService, private route: ActivatedRoute) {}

  ngOnInit(): void {
    const preselected = Number(this.route.snapshot.queryParamMap.get('categoriaId'));
    this.api.getPublicCategorias().subscribe({
      next: (data) => {
        this.categorias = data;
        if (preselected && data.some(c => c.id === preselected)) {
          this.form.categoriaId = preselected;
        }
      }
    });
  }

  enviarSolicitud(): void {
    this.submitting = true;
    this.successMsg = '';
    this.errorMsg = '';

    this.api.crearSolicitudPublica(this.form).subscribe({
      next: () => {
        this.successMsg = '¡Solicitud registrada con éxito! Estado inicial: PENDIENTE. Nos pondremos en contacto contigo pronto.';
        this.form = { nombresAlumno: '', categoriaId: 0, nombreApoderado: '', telefono: '', mensaje: '' };
        this.submitting = false;
      },
      error: (err) => {
        this.errorMsg = err?.error?.message || 'No se pudo enviar la solicitud. Verifica los datos e inténtalo nuevamente.';
        this.submitting = false;
      }
    });
  }
}
