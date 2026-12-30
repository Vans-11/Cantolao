import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  template: `
    <div class="login-shell">
      <div class="tech-grid"></div>
      <div class="glow glow-1"></div>
      <div class="glow glow-2"></div>

      <div class="login-card">
        <div class="login-top">
          <img src="cantolao-logo.png" alt="Logo Academia Cantolao" class="brand-logo">
          <span class="system-tag">CANTOLAO CORE • ADMIN CONSOLE</span>
          <h1>Acceso Administrativo</h1>
          <p>Ingresa tus credenciales para gestionar la academia</p>
        </div>

        <div *ngIf="error" class="alert-dark">{{ error }}</div>

        <form (ngSubmit)="onSubmit()" #f="ngForm">
          <div class="field">
            <label for="username">Usuario</label>
            <input id="username" name="username" class="input-dark" required
                   [(ngModel)]="username" placeholder="admin" autocomplete="username">
          </div>

          <div class="field">
            <label for="password">Contraseña</label>
            <input id="password" name="password" type="password" class="input-dark" required
                   [(ngModel)]="password" placeholder="••••••••" autocomplete="current-password">
          </div>

          <button type="submit" class="btn-tech" [disabled]="loading || f.invalid">
            <span>{{ loading ? 'Autenticando...' : 'Iniciar sesión' }}</span>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M5 12h14M13 5l7 7-7 7"/>
            </svg>
          </button>
        </form>

        <div class="login-footer">
          <a routerLink="/">← Volver al portal público</a>
          <span class="sec-badge">JWT Protected</span>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .login-shell {
      position: relative;
      min-height: 100vh;
      display: grid;
      place-items: center;
      background: #060a14;
      padding: 1.25rem;
      overflow: hidden;
      color: #f8fafc;
    }
    .tech-grid {
      position: absolute;
      inset: 0;
      background-image:
        linear-gradient(rgba(148, 163, 184, 0.05) 1px, transparent 1px),
        linear-gradient(90deg, rgba(148, 163, 184, 0.05) 1px, transparent 1px);
      background-size: 36px 36px;
      pointer-events: none;
    }
    .glow {
      position: absolute;
      width: 420px;
      height: 420px;
      border-radius: 9999px;
      filter: blur(110px);
      opacity: 0.22;
      pointer-events: none;
    }
    .glow-1 { background: #facc15; top: -120px; left: -80px; }
    .glow-2 { background: #ca8a04; bottom: -140px; right: -80px; }

    .login-card {
      position: relative;
      z-index: 2;
      width: 100%;
      max-width: 430px;
      background: rgba(15, 23, 42, 0.88);
      backdrop-filter: blur(18px);
      border: 1px solid rgba(250, 204, 21, 0.22);
      border-radius: 1rem;
      padding: 2.25rem;
      box-shadow: 0 25px 60px rgba(0, 0, 0, 0.55);
    }
    .login-top { text-align: center; margin-bottom: 1.75rem; }
    .brand-logo {
      width: 64px;
      height: 74px;
      object-fit: contain;
      display: block;
      margin: 0 auto 0.85rem;
      filter: drop-shadow(0 6px 14px rgba(250, 204, 21, 0.22));
    }
    .system-tag {
      display: inline-block;
      font-size: 0.68rem;
      font-weight: 700;
      letter-spacing: 0.14em;
      color: #facc15;
      margin-bottom: 0.5rem;
    }
    .login-top h1 { font-size: 1.5rem; color: #ffffff; margin-bottom: 0.35rem; }
    .login-top p { font-size: 0.88rem; color: #94a3b8; }

    .alert-dark {
      background: rgba(220, 38, 38, 0.14);
      border: 1px solid rgba(248, 113, 113, 0.35);
      color: #fca5a5;
      padding: 0.75rem 0.9rem;
      border-radius: 0.5rem;
      font-size: 0.86rem;
      margin-bottom: 1.1rem;
    }

    .field { display: flex; flex-direction: column; gap: 0.4rem; margin-bottom: 1.1rem; }
    .field label { font-size: 0.82rem; font-weight: 600; color: #cbd5e1; letter-spacing: 0.02em; }
    .input-dark {
      width: 100%;
      padding: 0.72rem 0.9rem;
      border-radius: 0.5rem;
      border: 1px solid rgba(148, 163, 184, 0.22);
      background: rgba(2, 6, 23, 0.7);
      color: #f8fafc;
      font-size: 0.95rem;
      font-family: inherit;
      transition: border-color 0.2s, box-shadow 0.2s;
    }
    .input-dark:focus {
      outline: none;
      border-color: #facc15;
      box-shadow: 0 0 0 3px rgba(250, 204, 21, 0.16);
    }

    .btn-tech {
      width: 100%;
      margin-top: 0.4rem;
      padding: 0.8rem 1.2rem;
      border-radius: 0.55rem;
      border: none;
      background: linear-gradient(135deg, #facc15, #eab308);
      color: #0f172a;
      font-weight: 700;
      font-size: 0.95rem;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 0.5rem;
      cursor: pointer;
      transition: transform 0.15s, filter 0.2s;
    }
    .btn-tech svg { width: 18px; height: 18px; }
    .btn-tech:hover:not(:disabled) { filter: brightness(1.06); transform: translateY(-1px); }
    .btn-tech:disabled { opacity: 0.55; cursor: not-allowed; }

    .login-footer {
      margin-top: 1.5rem;
      padding-top: 1.1rem;
      border-top: 1px solid rgba(148, 163, 184, 0.14);
      display: flex;
      justify-content: space-between;
      align-items: center;
      font-size: 0.82rem;
      color: #94a3b8;
    }
    .login-footer a:hover { color: #facc15; }
    .sec-badge {
      font-size: 0.72rem;
      padding: 0.2rem 0.55rem;
      border-radius: 9999px;
      background: rgba(250, 204, 21, 0.12);
      border: 1px solid rgba(250, 204, 21, 0.3);
      color: #fde047;
      font-weight: 600;
    }
  `]
})
export class LoginComponent {
  username = '';
  password = '';
  loading = false;
  error = '';

  constructor(private auth: AuthService, private router: Router) {}

  onSubmit(): void {
    this.loading = true;
    this.error = '';

    this.auth.login({ username: this.username, password: this.password }).subscribe({
      next: () => {
        this.loading = false;
        this.router.navigate(['/admin/dashboard']);
      },
      error: () => {
        this.error = 'Credenciales no válidas. Verifica usuario y contraseña.';
        this.loading = false;
      }
    });
  }
}
