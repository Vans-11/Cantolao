import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-public-layout',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  template: `
    <header class="navbar">
      <div class="container nav-inner">
        <a routerLink="/" class="brand">
          <img src="cantolao-logo.png" alt="Logo Academia Cantolao" class="brand-logo">
          <div>
            <strong>CANTOLAO</strong>
            <small>Academia de Fútbol</small>
          </div>
        </a>

        <button class="menu-toggle" (click)="menuOpen = !menuOpen" aria-label="Menú">
          ☰
        </button>

        <nav class="nav-links" [class.open]="menuOpen" (click)="menuOpen = false">
          <a routerLink="/" routerLinkActive="active" [routerLinkActiveOptions]="{exact: true}">Inicio</a>
          <a routerLink="/nosotros" routerLinkActive="active">Nosotros</a>
          <a routerLink="/categorias" routerLinkActive="active">Categorías</a>
          <a routerLink="/horarios" routerLinkActive="active">Horarios</a>
          <a routerLink="/clase-gratuita" routerLinkActive="active">Clase Gratuita</a>
          <a routerLink="/contacto" routerLinkActive="active">Contacto</a>
          <a routerLink="/admin/login" class="btn btn-primary btn-sm">Panel Admin</a>
        </nav>
      </div>
    </header>

    <main class="main-content">
      <router-outlet></router-outlet>
    </main>

    <footer class="footer">
      <div class="container footer-grid">
        <div>
          <div class="brand footer-brand">
            <img src="cantolao-logo.png" alt="Logo Academia Cantolao" class="brand-logo">
            <div>
              <strong>ACADEMIA CANTOLAO</strong>
              <small>Formando campeones dentro y fuera de la cancha</small>
            </div>
          </div>
          <p class="footer-desc">
            Formación deportiva integral para niños y jóvenes desde los 6 hasta los 16 años.
          </p>
        </div>
        <div>
          <h4>Navegación</h4>
          <ul>
            <li><a routerLink="/">Inicio</a></li>
            <li><a routerLink="/nosotros">Nosotros</a></li>
            <li><a routerLink="/categorias">Categorías</a></li>
            <li><a routerLink="/horarios">Horarios</a></li>
            <li><a routerLink="/clase-gratuita">Clase gratuita</a></li>
          </ul>
        </div>
        <div>
          <h4>Contacto</h4>
          <p>📍 Cancha Principal - Sede Cantolao</p>
          <p>📞 +51 999 888 777</p>
          <p>✉️ informes&#64;cantolao.pe</p>
          <div class="socials">
            <a href="https://wa.me/51999888777" target="_blank" rel="noopener">WhatsApp</a>
            <a href="#facebook">Facebook</a>
            <a href="#instagram">Instagram</a>
          </div>
        </div>
      </div>
      <div class="footer-bottom">
        <div class="container">
          © {{ year }} Academia de Fútbol Cantolao. Todos los derechos reservados.
        </div>
      </div>
    </footer>
  `,
  styles: [`
    .navbar {
      background: var(--cantolao-dark);
      color: #ffffff;
      position: sticky;
      top: 0;
      z-index: 50;
      box-shadow: 0 2px 10px rgba(0, 0, 0, 0.15);
    }
    .nav-inner {
      display: flex;
      align-items: center;
      justify-content: space-between;
      height: 70px;
    }
    .brand {
      display: flex;
      align-items: center;
      gap: 0.75rem;
    }
    .brand-logo {
      width: 40px;
      height: 46px;
      object-fit: contain;
      border-radius: 0.35rem;
    }
    .brand strong {
      display: block;
      font-size: 1.05rem;
      letter-spacing: 0.04em;
    }
    .brand small {
      display: block;
      font-size: 0.75rem;
      color: #cbd5e1;
    }
    .nav-links {
      display: flex;
      align-items: center;
      gap: 1.35rem;
      font-size: 0.92rem;
      font-weight: 500;
    }
    .nav-links a:not(.btn):hover,
    .nav-links a:not(.btn).active {
      color: var(--cantolao-gold);
    }
    .menu-toggle {
      display: none;
      background: transparent;
      border: 1px solid #334155;
      color: #fff;
      font-size: 1.3rem;
      padding: 0.35rem 0.65rem;
      border-radius: 0.4rem;
      cursor: pointer;
    }
    .main-content {
      min-height: calc(100vh - 280px);
    }
    .footer {
      background: var(--cantolao-dark);
      color: #cbd5e1;
      padding-top: 3rem;
      margin-top: 4rem;
    }
    .footer-grid {
      display: grid;
      grid-template-columns: 1.5fr 1fr 1fr;
      gap: 2rem;
      padding-bottom: 2.5rem;
    }
    .footer h4 {
      color: #ffffff;
      margin-bottom: 0.85rem;
      font-size: 1rem;
    }
    .footer ul {
      list-style: none;
      display: flex;
      flex-direction: column;
      gap: 0.45rem;
    }
    .footer a:hover { color: var(--cantolao-gold); }
    .footer-desc {
      margin-top: 0.85rem;
      font-size: 0.9rem;
      max-width: 320px;
    }
    .socials {
      display: flex;
      gap: 1rem;
      margin-top: 0.75rem;
      color: var(--cantolao-gold);
      font-weight: 600;
    }
    .footer-bottom {
      border-top: 1px solid #1e293b;
      padding: 1rem 0;
      font-size: 0.85rem;
      text-align: center;
    }
    @media (max-width: 860px) {
      .menu-toggle { display: block; }
      .nav-links {
        display: none;
        position: absolute;
        top: 70px;
        left: 0;
        right: 0;
        background: var(--cantolao-dark-2);
        flex-direction: column;
        padding: 1.25rem;
        gap: 1rem;
      }
      .nav-links.open { display: flex; }
      .footer-grid { grid-template-columns: 1fr; }
    }
  `]
})
export class PublicLayoutComponent {
  menuOpen = false;
  year = new Date().getFullYear();
}
