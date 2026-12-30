import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ApiService } from '../../core/services/api.service';
import { Categoria } from '../../core/models/cantolao.models';

@Component({
  selector: 'app-categorias',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <section class="page-header">
      <div class="container">
        <h1>Categorías y Programas Deportivos</h1>
        <p>Programas actualizados directamente desde nuestra base de datos.</p>
      </div>
    </section>

    <section class="container page-body">
      <div *ngIf="loading" class="card">Cargando categorías...</div>
      <div *ngIf="error" class="alert alert-error">{{ error }}</div>

      <div class="cards-grid" *ngIf="!loading && categorias.length">
        <div class="card cat-card" *ngFor="let c of categorias">
          <div class="cat-top">
            <span class="badge badge-warning">{{ c.bloque }}</span>
            <span class="edad-pill">{{ c.rangoEdad }} años</span>
          </div>
          <h2>{{ c.nombre }}</h2>
          <p class="desc">{{ c.descripcion || 'Programa integral de formación futbolística.' }}</p>

          <div class="pricing">
            <div>
              <small>Mensualidad</small>
              <strong>S/ {{ c.mensualidad | number:'1.2-2' }}</strong>
            </div>
            <div>
              <small>Inscripción</small>
              <strong>S/ {{ c.costoInscripcion | number:'1.2-2' }}</strong>
            </div>
          </div>

          <a routerLink="/clase-gratuita" [queryParams]="{categoriaId: c.id}" class="btn btn-primary" style="width: 100%;">
            Solicitar clase gratuita
          </a>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .page-header { background: var(--cantolao-dark); color: #fff; padding: 3rem 0; }
    .page-header h1 { font-size: 2.2rem; margin-bottom: 0.4rem; }
    .page-header p { color: #cbd5e1; }
    .page-body { padding: 3rem 1.25rem; }
    .cards-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
      gap: 1.5rem;
    }
    .cat-card { display: flex; flex-direction: column; justify-content: space-between; gap: 1rem; }
    .cat-top { display: flex; justify-content: space-between; align-items: center; }
    .edad-pill { font-size: 0.85rem; font-weight: 600; color: var(--cantolao-muted); }
    .desc { font-size: 0.92rem; color: var(--cantolao-muted); flex: 1; }
    .pricing {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 0.75rem;
      background: #f8fafc;
      padding: 0.85rem;
      border-radius: 0.6rem;
    }
    .pricing small { display: block; font-size: 0.75rem; color: var(--cantolao-muted); }
    .pricing strong { font-size: 1.15rem; color: var(--cantolao-dark); }
  `]
})
export class CategoriasComponent implements OnInit {
  categorias: Categoria[] = [];
  loading = true;
  error = '';

  constructor(private api: ApiService) {}

  ngOnInit(): void {
    this.api.getPublicCategorias().subscribe({
      next: (data) => {
        this.categorias = data;
        this.loading = false;
      },
      error: () => {
        this.error = 'No se pudieron cargar las categorías en este momento.';
        this.loading = false;
      }
    });
  }
}
