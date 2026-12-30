import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';
import { LoginRequest, LoginResponse } from '../models/cantolao.models';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly apiUrl = 'https://cantolao.onrender.com/api/auth';
  private readonly tokenKey = 'cantolao_jwt_token';
  private readonly userKey = 'cantolao_admin_user';

  constructor(private http: HttpClient) {}

  login(credentials: LoginRequest): Observable<LoginResponse> {
    return this.http.post<LoginResponse>(`${this.apiUrl}/login`, credentials).pipe(
      tap((res) => {
        localStorage.setItem(this.tokenKey, res.token);
        localStorage.setItem(this.userKey, JSON.stringify({
          username: res.username,
          nombreCompleto: res.nombreCompleto
        }));
      })
    );
  }

  logout(): void {
    localStorage.removeItem(this.tokenKey);
    localStorage.removeItem(this.userKey);
  }

  getToken(): string | null {
    return localStorage.getItem(this.tokenKey);
  }

  isAuthenticated(): boolean {
    return !!this.getToken();
  }

  getAdminName(): string {
    const raw = localStorage.getItem(this.userKey);
    if (!raw) return 'Administrador';
    try {
      return JSON.parse(raw).nombreCompleto || 'Administrador';
    } catch {
      return 'Administrador';
    }
  }
}
