import { Component } from '@angular/core';

@Component({
  selector: 'app-contacto',
  standalone: true,
  template: `
    <section class="page-header">
      <div class="container">
        <h1>Contacto</h1>
        <p>Comunícate directamente con la Academia de Fútbol Cantolao.</p>
      </div>
    </section>

    <section class="container page-body">
      <div class="grid-2">
        <div class="card">
          <h2>Canales de Atención</h2>
          <div class="contact-item">
            <strong>📞 Teléfono</strong>
            <span>+51 999 888 777</span>
          </div>
          <div class="contact-item">
            <strong>💬 WhatsApp</strong>
            <a href="https://wa.me/51999888777" target="_blank" rel="noopener" class="btn btn-success btn-sm">
              Escribir por WhatsApp
            </a>
          </div>
          <div class="contact-item">
            <strong>✉️ Correo institucional</strong>
            <span>informes&#64;cantolao.pe</span>
          </div>
          <div class="contact-item">
            <strong>📍 Dirección</strong>
            <span>Cancha Principal - Sede Academia Cantolao</span>
          </div>
          <div class="contact-item">
            <strong>🕒 Atención al público</strong>
            <span>Lunes a Viernes de 3:30 p.m. a 7:00 p.m.</span>
          </div>
        </div>

        <div class="card map-card">
          <h2>Ubicación</h2>
          <p style="color: var(--cantolao-muted); margin-bottom: 1rem;">
            Encuéntranos en nuestra sede principal de entrenamientos.
          </p>
          <div class="map-placeholder">
            <span>📍 Cancha Principal Cantolao</span>
            <small>Lunes a Viernes • Entrenamientos desde las 16:00 hrs</small>
          </div>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .page-header { background: var(--cantolao-dark); color: #fff; padding: 3rem 0; }
    .page-header h1 { font-size: 2.2rem; margin-bottom: 0.4rem; }
    .page-header p { color: #cbd5e1; }
    .page-body { padding: 3rem 1.25rem; }
    .grid-2 { display: grid; grid-template-columns: repeat(2, 1fr); gap: 1.5rem; }
    .contact-item {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 0.85rem 0;
      border-bottom: 1px solid var(--cantolao-border);
    }
    .contact-item:last-child { border-bottom: none; }
    .map-placeholder {
      background: linear-gradient(135deg, #dcfce7, #fef9c3);
      border: 2px dashed var(--cantolao-gold-dark);
      border-radius: 0.75rem;
      height: 240px;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 0.4rem;
      font-weight: 700;
    }
    @media (max-width: 768px) { .grid-2 { grid-template-columns: 1fr; } }
  `]
})
export class ContactoComponent {}
