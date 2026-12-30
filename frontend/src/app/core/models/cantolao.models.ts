export type Bloque = 'BABY' | 'INTERMEDIO' | 'MAYORES';
export type EstadoInscripcion = 'ACTIVA' | 'FINALIZADA';
export type ConceptoPago = 'INSCRIPCION' | 'MENSUALIDAD';
export type MetodoPago = 'YAPE' | 'PLIN' | 'TRANSFERENCIA' | 'EFECTIVO';
export type EstadoPago = 'PAGADO' | 'PENDIENTE' | 'VENCIDO';
export type EstadoSolicitud = 'PENDIENTE' | 'CONTACTADO' | 'PROGRAMADO' | 'REALIZADO' | 'CANCELADO' | 'NO_ASISTIO';

export interface LoginRequest {
  username: string;
  password: string;
}

export interface LoginResponse {
  token: string;
  username: string;
  nombreCompleto: string;
}

export interface Categoria {
  id: number;
  nombre: string;
  edadMin: number;
  edadMax: number;
  rangoEdad: string;
  mensualidad: number;
  costoInscripcion: number;
  bloque: Bloque;
  capacidadReferencia?: number;
  descripcion?: string;
  activo: boolean;
}

export interface Horario {
  id: number;
  categoriaId: number;
  categoriaNombre: string;
  bloque: Bloque;
  diaSemana: string;
  horaInicio: string;
  horaFin: string;
  lugar: string;
  activo: boolean;
}

export interface Alumno {
  id: number;
  nombres: string;
  apellidos: string;
  fechaNacimiento: string;
  documentoIdentidad: string;
  nombreApoderado: string;
  telefonoApoderado: string;
  fechaRegistro: string;
  activo: boolean;
}

export interface Inscripcion {
  id: number;
  alumnoId: number;
  alumnoNombreCompleto: string;
  alumnoDocumento: string;
  categoriaId: number;
  categoriaNombre: string;
  fechaInicio: string;
  fechaFin?: string;
  estado: EstadoInscripcion;
}

export interface Pago {
  id: number;
  inscripcionId: number;
  alumnoId: number;
  alumnoNombreCompleto: string;
  categoriaNombre: string;
  concepto: ConceptoPago;
  monto: number;
  mes: number;
  anio: number;
  fechaPago?: string;
  metodoPago: MetodoPago;
  estado: EstadoPago;
  observacion?: string;
  createdAt: string;
}

export interface SolicitudClase {
  id: number;
  nombresAlumno: string;
  categoriaId: number;
  categoriaNombre: string;
  nombreApoderado: string;
  telefono: string;
  mensaje?: string;
  fechaSolicitud: string;
  estado: EstadoSolicitud;
  observacionAdmin?: string;
}

export interface DashboardResumen {
  totalAlumnos: number;
  alumnosActivos: number;
  alumnosInactivos: number;
  totalCategorias: number;
  categoriasActivas: number;
  categoriasInactivas: number;
  totalInscripciones: number;
  inscripcionesActivas: number;
  inscripcionesFinalizadas: number;
  totalPagos: number;
  pagosRealizados: number;
  pagosPendientes: number;
  ingresosRegistrados: number;
  totalSolicitudes: number;
  solicitudesPendientes: number;
  solicitudesAtendidas: number;
  ultimosAlumnos: Alumno[];
  ultimosPagos: Pago[];
  solicitudesRecientes: SolicitudClase[];
}
