import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ApiService } from '../../core/services/api.service';
import { Categoria } from '../../core/models/cantolao.models';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <section class="hero">
      <div class="container hero-grid">
        <div>
          <span class="hero-tag">⚽ Temporada 2026 • Inscripciones Abiertas</span>
          <h1>Forma parte de la Academia de Fútbol <span>Cantolao</span></h1>
          <p>
            Entrenamiento formativo y competitivo para niños y jóvenes de 6 a 16 años.
            Metodología moderna, valores deportivos y una clase gratuita de prueba.
          </p>
          <div class="hero-actions">
            <a routerLink="/clase-gratuita" class="btn btn-primary">Solicitar Clase Gratuita</a>
            <a routerLink="/categorias" class="btn btn-outline-light">Consultar Categorías</a>
          </div>
        </div>
        <div class="hero-card">
          <h3>Bloques de Formación</h3>
          <div class="bloque-item">
            <strong>BABY (6–8 años)</strong>
            <span>~10 alumnos por grupo • Sub-8</span>
          </div>
          <div class="bloque-item">
            <strong>INTERMEDIO (9–13 años)</strong>
            <span>~18–20 alumnos por grupo • Sub-10 a Sub-13</span>
          </div>
          <div class="bloque-item">
            <strong>MAYORES (13–16 años)</strong>
            <span>~20–23 alumnos por grupo • Sub-14 a Sub-16</span>
          </div>
          <a routerLink="/horarios" class="btn btn-secondary" style="width: 100%; margin-top: 0.75rem;">
            Ver Horarios de Entrenamiento →
          </a>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="section-header">
          <h2>¿Por qué entrenar en Cantolao?</h2>
          <p>Formamos deportistas íntegros con disciplina, técnica y trabajo en equipo.</p>
        </div>
        <div class="grid-3">
          <div class="card">
            <div class="icon">🏆</div>
            <h3>Metodología Formativa</h3>
            <p>Entrenamientos adaptados a cada etapa: desde iniciación motriz hasta táctica competitiva.</p>
          </div>
          <div class="card">
            <div class="icon">📅</div>
            <h3>Horarios Flexibles</h3>
            <p>Sesiones organizadas por bloque en nuestra Cancha Principal de lunes a viernes.</p>
          </div>
          <div class="card">
            <div class="icon">🤝</div>
            <h3>Clase de Prueba Gratuita</h3>
            <p>Solicita una clase sin compromiso para que tu hijo conozca al equipo antes de matricularse.</p>
          </div>
        </div>
      </div>
    </section>

    <section class="section section-alt" *ngIf="categorias.length">
      <div class="container">
        <div class="section-header">
          <h2>Nuestras Categorías</h2>
          <p>Información actualizada directamente desde nuestra academia.</p>
        </div>
        <div class="grid-4">
          <div class="card cat-card" *ngFor="let cat of categorias.slice(0, 4)">
            <span class="badge badge-warning">{{ cat.bloque }}</span>
            <h3>{{ cat.nombre }}</h3>
            <p class="edad">Edad: {{ cat.rangoEdad }} años</p>
            <p class="precio">S/ {{ cat.mensualidad | number:'1.2-2' }} <small>/mes</small></p>
          </div>
        </div>
        <div style="text-align: center; margin-top: 2rem;">
          <a routerLink="/categorias" class="btn btn-secondary">Ver todas las categorías</a>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .hero {
      background: linear-gradient(135deg, #0f172a 0%, #1e293b 65%, #334155 100%);
      color: #ffffff;
      padding: 4.5rem 0;
    }
    .hero-grid {
      display: grid;
      grid-template-columns: 1.3fr 1fr;
      gap: 2.5rem;
      align-items: center;
    }
    .hero-tag {
      display: inline-block;
      background: rgba(250, 204, 21, 0.15);
      color: var(--cantolao-gold);
      padding: 0.35rem 0.85rem;
      border-radius: 9999px;
      font-size: 0.85rem;
      font-weight: 600;
      margin-bottom: 1rem;
    }
    .hero h1 {
      font-size: 2.75rem;
      margin-bottom: 1rem;
    }
    .hero h1 span {
      color: var(--cantolao-gold);
    }
    .hero p {
      color: #cbd5e1;
      font-size: 1.05rem;
      margin-bottom: 1.75rem;
    }
    .hero-actions {
      display: flex;
      gap: 1rem;
      flex-wrap: wrap;
    }
    .btn-outline-light {
      border: 1.5px solid rgba(255,255,255,0.35);
      color: #ffffff;
    }
    .btn-outline-light:hover {
      background: rgba(255,255,255,0.1);
    }
    .hero-card {
      background: #ffffff;
      color: var(--cantolao-dark);
      border-radius: 1rem;
      padding: 1.75rem;
      box-shadow: 0 20px 40px rgba(0,0,0,0.25);
    }
    .hero-card h3 {
      margin-bottom: 1rem;
      font-size: 1.15rem;
    }
    .bloque-item {
      padding: 0.75rem;
      background: #f8fafc;
      border-left: 4px solid var(--cantolao-gold);
      border-radius: 0.4rem;
      margin-bottom: 0.75rem;
    }
    .bloque-item strong { display: block; font-size: 0.95rem; }
    .bloque-item span { font-size: 0.83rem; color: var(--cantolao-muted); }
    .section { padding: 4rem 0; }
    .section-alt { background: #ffffff; border-top: 1px solid var(--cantolao-border); }
    .section-header { text-align: center; margin-bottom: 2.5rem; }
    .section-header h2 { font-size: 2rem; margin-bottom: 0.5rem; }
    .section-header p { color: var(--cantolao-muted); }
    .grid-3 { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1.5rem; }
    .grid-4 { display: grid; grid-template-columns: repeat(4, 1fr); gap: 1.25rem; }
    .icon { font-size: 2rem; margin-bottom: 0.75rem; }
    .cat-card h3 { margin: 0.65rem 0 0.25rem; font-size: 1.25rem; }
    .edad { color: var(--cantolao-muted); font-size: 0.9rem; }
    .precio { font-size: 1.35rem; font-weight: 800; color: var(--cantolao-dark); margin-top: 0.75rem; }
    .precio small { font-size: 0.8rem; font-weight: 500; color: var(--cantolao-muted); }
    @media (max-width: 900px) {
      .hero-grid, .grid-3, .grid-4 { grid-template-columns: 1fr; }
      .hero h1 { font-size: 2rem; }
    }
  `]
})
export class HomeComponent implements OnInit {
  categorias: Categoria[] = [];

  constructor(private api: ApiService) {}

  ngOnInit(): void {
    this.api.getPublicCategorias().subscribe({
      next: (data) => (this.categorias = data),
      error: () => (this.categorias = [])
    });
  }
}
