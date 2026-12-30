import { Component } from '@angular/core';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-admin-layout',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  template: `
    <div class="admin-shell">
      <aside class="sidebar">
        <div class="sidebar-brand">
          <img src="cantolao-logo.png" alt="Logo Academia Cantolao" class="brand-logo">
          <div>
            <strong>CANTOLAO</strong>
            <small>MANAGEMENT CONSOLE</small>
          </div>
        </div>

        <div class="nav-label">OPERACIONES</div>
        <nav class="sidebar-nav">
          <a routerLink="/admin/dashboard" routerLinkActive="active">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
              <rect x="3" y="3" width="7" height="7" rx="1.5"/>
              <rect x="14" y="3" width="7" height="7" rx="1.5"/>
              <rect x="3" y="14" width="7" height="7" rx="1.5"/>
              <rect x="14" y="14" width="7" height="7" rx="1.5"/>
            </svg>
            <span>Dashboard</span>
          </a>

          <a routerLink="/admin/alumnos" routerLinkActive="active">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
              <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
              <circle cx="9" cy="7" r="4"/>
              <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
              <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
            </svg>
            <span>Alumnos</span>
          </a>

          <a routerLink="/admin/categorias" routerLinkActive="active">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
              <path d="M12 2L2 7l10 5 10-5-10-5z"/>
              <path d="M2 17l10 5 10-5"/>
              <path d="M2 12l10 5 10-5"/>
            </svg>
            <span>Categorías</span>
          </a>

          <a routerLink="/admin/horarios" routerLinkActive="active">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
              <circle cx="12" cy="12" r="9"/>
              <polyline points="12 7 12 12 15.5 14"/>
            </svg>
            <span>Horarios</span>
          </a>

          <a routerLink="/admin/inscripciones" routerLinkActive="active">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
              <polyline points="14 2 14 8 20 8"/>
              <line x1="9" y1="15" x2="15" y2="15"/>
            </svg>
            <span>Inscripciones</span>
          </a>

          <a routerLink="/admin/pagos" routerLinkActive="active">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
              <rect x="2" y="5" width="20" height="14" rx="2"/>
              <line x1="2" y1="10" x2="22" y2="10"/>
            </svg>
            <span>Pagos</span>
          </a>

          <a routerLink="/admin/solicitudes" routerLinkActive="active">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
              <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
            </svg>
            <span>Solicitudes</span>
          </a>
        </nav>

        <div class="sidebar-footer">
          <a routerLink="/" class="footer-btn">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
              <circle cx="12" cy="12" r="10"/>
              <line x1="2" y1="12" x2="22" y2="12"/>
              <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>
            </svg>
            <span>Portal Público</span>
          </a>
          <button (click)="logout()" class="logout-btn">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
              <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/>
              <polyline points="16 17 21 12 16 7"/>
              <line x1="21" y1="12" x2="9" y2="12"/>
            </svg>
            <span>Cerrar sesión</span>
          </button>
        </div>
      </aside>

      <div class="admin-main">
        <header class="topbar">
          <div class="topbar-left">
            <span class="status-dot"></span>
            <span class="topbar-title">Panel de Control • Cantolao</span>
          </div>
          <div class="topbar-right">
            <span class="env-pill">API REST • JWT</span>
            <span class="admin-user">{{ adminName }}</span>
          </div>
        </header>
        <div class="admin-content">
          <router-outlet></router-outlet>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .admin-shell {
      display: grid;
      grid-template-columns: 256px 1fr;
      min-height: 100vh;
      background: #f1f5f9;
    }
    .sidebar {
      background: #0b1120;
      color: #94a3b8;
      display: flex;
      flex-direction: column;
      padding: 1.25rem 0.9rem;
      border-right: 1px solid #1e293b;
    }
    .sidebar-brand {
      display: flex;
      align-items: center;
      gap: 0.75rem;
      padding: 0.25rem 0.4rem 1.25rem;
      border-bottom: 1px solid rgba(148, 163, 184, 0.12);
      margin-bottom: 1.25rem;
    }
    .brand-logo {
      width: 38px;
      height: 44px;
      object-fit: contain;
      flex-shrink: 0;
    }
    .sidebar-brand strong { display: block; font-size: 0.98rem; color: #f8fafc; letter-spacing: 0.06em; }
    .sidebar-brand small { font-size: 0.64rem; color: #facc15; letter-spacing: 0.12em; font-weight: 700; }

    .nav-label {
      font-size: 0.68rem;
      font-weight: 700;
      letter-spacing: 0.12em;
      color: #475569;
      padding: 0 0.75rem 0.5rem;
    }

    .sidebar-nav {
      display: flex;
      flex-direction: column;
      gap: 0.25rem;
      flex: 1;
    }
    .sidebar-nav a {
      display: flex;
      align-items: center;
      gap: 0.75rem;
      padding: 0.65rem 0.85rem;
      border-radius: 0.5rem;
      font-size: 0.89rem;
      font-weight: 500;
      color: #94a3b8;
      border-left: 2px solid transparent;
      transition: all 0.15s ease;
    }
    .sidebar-nav a svg { width: 18px; height: 18px; flex-shrink: 0; }
    .sidebar-nav a:hover {
      background: rgba(255, 255, 255, 0.04);
      color: #e2e8f0;
    }
    .sidebar-nav a.active {
      background: rgba(250, 204, 21, 0.12);
      color: #facc15;
      border-left-color: #facc15;
      font-weight: 600;
    }

    .sidebar-footer {
      border-top: 1px solid rgba(148, 163, 184, 0.12);
      padding-top: 1rem;
      display: flex;
      flex-direction: column;
      gap: 0.4rem;
    }
    .footer-btn, .logout-btn {
      display: flex;
      align-items: center;
      gap: 0.7rem;
      padding: 0.6rem 0.85rem;
      border-radius: 0.5rem;
      font-size: 0.86rem;
      font-weight: 500;
      cursor: pointer;
      border: none;
      background: transparent;
      font-family: inherit;
      transition: background 0.15s;
    }
    .footer-btn { color: #cbd5e1; }
    .footer-btn:hover { background: rgba(255, 255, 255, 0.05); }
    .footer-btn svg, .logout-btn svg { width: 17px; height: 17px; }
    .logout-btn { color: #f87171; text-align: left; }
    .logout-btn:hover { background: rgba(239, 68, 68, 0.12); }

    .admin-main { display: flex; flex-direction: column; min-width: 0; }
    .topbar {
      background: #ffffff;
      border-bottom: 1px solid #e2e8f0;
      padding: 0.85rem 1.75rem;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }
    .topbar-left { display: flex; align-items: center; gap: 0.6rem; }
    .status-dot {
      width: 8px;
      height: 8px;
      border-radius: 9999px;
      background: #10b981;
      box-shadow: 0 0 0 3px rgba(16, 185, 129, 0.18);
    }
    .topbar-title { font-weight: 600; font-size: 0.94rem; color: #0f172a; }
    .topbar-right { display: flex; align-items: center; gap: 0.9rem; }
    .env-pill {
      font-size: 0.7rem;
      font-weight: 700;
      letter-spacing: 0.06em;
      padding: 0.22rem 0.6rem;
      border-radius: 9999px;
      background: #f1f5f9;
      color: #475569;
      border: 1px solid #e2e8f0;
    }
    .admin-user {
      font-size: 0.86rem;
      font-weight: 600;
      color: #0f172a;
    }
    .admin-content { padding: 1.75rem; }

    @media (max-width: 900px) {
      .admin-shell { grid-template-columns: 1fr; }
      .sidebar { padding: 1rem; }
    }
  `]
})
export class AdminLayoutComponent {
  adminName: string;

  constructor(private auth: AuthService, private router: Router) {
    this.adminName = this.auth.getAdminName();
  }

  logout(): void {
    this.auth.logout();
    this.router.navigate(['/admin/login']);
  }
}
