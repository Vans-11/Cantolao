import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-nosotros',
  standalone: true,
  imports: [RouterLink],
  template: `
    <section class="page-header">
      <div class="container">
        <h1>Nosotros</h1>
        <p>Conoce la historia, metodología y valores de la Academia de Fútbol Cantolao.</p>
      </div>
    </section>

    <section class="container page-body">
      <div class="grid-2">
        <div class="card">
          <h2>¿Quiénes somos?</h2>
          <p>
            Somos una academia formativa dedicada al desarrollo integral de niños y jóvenes apasionados por el fútbol.
            Combinamos formación técnica, táctica y valores humanos para potenciar el talento dentro y fuera del campo.
          </p>
        </div>
        <div class="card">
          <h2>Nuestra Historia</h2>
          <p>
            Inspirados en la tradición formadora del fútbol peruano, trabajamos por bloques de edad (Baby, Intermedio y Mayores)
            garantizando acompañamiento cercano y progresión deportiva continua.
          </p>
        </div>
      </div>

      <div class="grid-2" style="margin-top: 1.5rem;">
        <div class="card highlight">
          <h3>Misión</h3>
          <p>
            Brindar una formación futbolística moderna, inclusiva y disciplinada que impulse las habilidades deportivas
            y el crecimiento personal de cada alumno.
          </p>
        </div>
        <div class="card highlight">
          <h3>Visión</h3>
          <p>
            Consolidarnos como la academia referente en formación de menores, reconocida por la calidad de sus entrenamientos,
            su organización y la confianza de las familias.
          </p>
        </div>
      </div>

      <div class="card" style="margin-top: 1.5rem;">
        <h2>Valores y Metodología de Enseñanza</h2>
        <div class="values-grid">
          <div>
            <strong>🎯 Enfoque Formativo</strong>
            <p>Aprendizaje progresivo según edad y etapa madurativa.</p>
          </div>
          <div>
            <strong>🤝 Respeto y Trabajo en Equipo</strong>
            <p>Fomentamos el compañerismo, la puntualidad y el juego limpio.</p>
          </div>
          <div>
            <strong>⚡ Técnica y Táctica</strong>
            <p>Control, pase, conducción, toma de decisiones y visión de juego.</p>
          </div>
        </div>
        <div style="margin-top: 1.5rem;">
          <a routerLink="/clase-gratuita" class="btn btn-primary">Solicitar una clase gratuita</a>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .page-header {
      background: var(--cantolao-dark);
      color: #ffffff;
      padding: 3rem 0;
    }
    .page-header h1 { font-size: 2.25rem; margin-bottom: 0.4rem; }
    .page-header p { color: #cbd5e1; }
    .page-body { padding: 3rem 1.25rem; }
    .grid-2 { display: grid; grid-template-columns: repeat(2, 1fr); gap: 1.5rem; }
    .card h2, .card h3 { margin-bottom: 0.65rem; color: var(--cantolao-dark); }
    .highlight { border-top: 4px solid var(--cantolao-gold); }
    .values-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 1.25rem;
      margin-top: 1rem;
    }
    .values-grid strong { display: block; margin-bottom: 0.3rem; }
    @media (max-width: 800px) {
      .grid-2, .values-grid { grid-template-columns: 1fr; }
    }
  `]
})
export class NosotrosComponent {}
