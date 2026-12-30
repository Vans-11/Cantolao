import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import {
  Alumno,
  Categoria,
  DashboardResumen,
  EstadoPago,
  EstadoSolicitud,
  Horario,
  Inscripcion,
  Pago,
  SolicitudClase
} from '../models/cantolao.models';

@Injectable({ providedIn: 'root' })
export class ApiService {
  private readonly baseUrl = 'https://cantolao.onrender.com/api';

  constructor(private http: HttpClient) {}

  // ---- PÚBLICO ----
  getPublicCategorias(): Observable<Categoria[]> {
    return this.http.get<Categoria[]>(`${this.baseUrl}/public/categorias`);
  }

  getPublicHorarios(): Observable<Horario[]> {
    return this.http.get<Horario[]>(`${this.baseUrl}/public/horarios`);
  }

  crearSolicitudPublica(payload: {
    nombresAlumno: string;
    categoriaId: number;
    nombreApoderado: string;
    telefono: string;
    mensaje?: string;
  }): Observable<SolicitudClase> {
    return this.http.post<SolicitudClase>(`${this.baseUrl}/public/solicitudes`, payload);
  }

  // ---- ADMIN: DASHBOARD ----
  getDashboard(): Observable<DashboardResumen> {
    return this.http.get<DashboardResumen>(`${this.baseUrl}/admin/dashboard`);
  }

  // ---- ADMIN: ALUMNOS ----
  getAlumnos(q?: string): Observable<Alumno[]> {
    let params = new HttpParams();
    if (q && q.trim()) params = params.set('q', q.trim());
    return this.http.get<Alumno[]>(`${this.baseUrl}/admin/alumnos`, { params });
  }

  crearAlumno(payload: Partial<Alumno>): Observable<Alumno> {
    return this.http.post<Alumno>(`${this.baseUrl}/admin/alumnos`, payload);
  }

  actualizarAlumno(id: number, payload: Partial<Alumno>): Observable<Alumno> {
    return this.http.put<Alumno>(`${this.baseUrl}/admin/alumnos/${id}`, payload);
  }

  cambiarEstadoAlumno(id: number, activo: boolean): Observable<Alumno> {
    return this.http.patch<Alumno>(`${this.baseUrl}/admin/alumnos/${id}/estado`, { activo });
  }

  // ---- ADMIN: CATEGORÍAS ----
  getCategoriasAdmin(): Observable<Categoria[]> {
    return this.http.get<Categoria[]>(`${this.baseUrl}/admin/categorias`);
  }

  crearCategoria(payload: Partial<Categoria>): Observable<Categoria> {
    return this.http.post<Categoria>(`${this.baseUrl}/admin/categorias`, payload);
  }

  actualizarCategoria(id: number, payload: Partial<Categoria>): Observable<Categoria> {
    return this.http.put<Categoria>(`${this.baseUrl}/admin/categorias/${id}`, payload);
  }

  cambiarEstadoCategoria(id: number, activo: boolean): Observable<Categoria> {
    return this.http.patch<Categoria>(`${this.baseUrl}/admin/categorias/${id}/estado`, { activo });
  }

  // ---- ADMIN: HORARIOS ----
  getHorariosAdmin(): Observable<Horario[]> {
    return this.http.get<Horario[]>(`${this.baseUrl}/admin/horarios`);
  }

  crearHorario(payload: Partial<Horario>): Observable<Horario> {
    return this.http.post<Horario>(`${this.baseUrl}/admin/horarios`, payload);
  }

  actualizarHorario(id: number, payload: Partial<Horario>): Observable<Horario> {
    return this.http.put<Horario>(`${this.baseUrl}/admin/horarios/${id}`, payload);
  }

  cambiarEstadoHorario(id: number, activo: boolean): Observable<Horario> {
    return this.http.patch<Horario>(`${this.baseUrl}/admin/horarios/${id}/estado`, { activo });
  }

  // ---- ADMIN: INSCRIPCIONES ----
  getInscripciones(alumnoId?: number): Observable<Inscripcion[]> {
    let params = new HttpParams();
    if (alumnoId) params = params.set('alumnoId', alumnoId);
    return this.http.get<Inscripcion[]>(`${this.baseUrl}/admin/inscripciones`, { params });
  }

  crearInscripcion(payload: Partial<Inscripcion>): Observable<Inscripcion> {
    return this.http.post<Inscripcion>(`${this.baseUrl}/admin/inscripciones`, payload);
  }

  finalizarInscripcion(id: number): Observable<Inscripcion> {
    return this.http.patch<Inscripcion>(`${this.baseUrl}/admin/inscripciones/${id}/finalizar`, {});
  }

  // ---- ADMIN: PAGOS ----
  getPagos(inscripcionId?: number, alumnoId?: number): Observable<Pago[]> {
    let params = new HttpParams();
    if (inscripcionId) params = params.set('inscripcionId', inscripcionId);
    if (alumnoId) params = params.set('alumnoId', alumnoId);
    return this.http.get<Pago[]>(`${this.baseUrl}/admin/pagos`, { params });
  }

  crearPago(payload: Partial<Pago>): Observable<Pago> {
    return this.http.post<Pago>(`${this.baseUrl}/admin/pagos`, payload);
  }

  actualizarEstadoPago(id: number, estado: EstadoPago, observacion?: string): Observable<Pago> {
    return this.http.patch<Pago>(`${this.baseUrl}/admin/pagos/${id}/estado`, { estado, observacion });
  }

  // ---- ADMIN: SOLICITUDES ----
  getSolicitudes(): Observable<SolicitudClase[]> {
    return this.http.get<SolicitudClase[]>(`${this.baseUrl}/admin/solicitudes`);
  }

  actualizarEstadoSolicitud(id: number, estado: EstadoSolicitud, observacionAdmin?: string): Observable<SolicitudClase> {
    return this.http.patch<SolicitudClase>(`${this.baseUrl}/admin/solicitudes/${id}/estado`, {
      estado,
      observacionAdmin
    });
  }
}
