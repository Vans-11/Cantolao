-- ============================================================================
-- Base de Datos: cantolao_db
-- Sistema Web - Academia de Fútbol Cantolao
-- ============================================================================

CREATE DATABASE IF NOT EXISTS cantolao_db
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE cantolao_db;

-- 1. Tabla: administrador
CREATE TABLE IF NOT EXISTS administrador (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  username VARCHAR(50) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  nombre_completo VARCHAR(120) NOT NULL,
  email VARCHAR(120) NULL,
  activo BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- 2. Tabla: categoria
CREATE TABLE IF NOT EXISTS categoria (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  nombre VARCHAR(50) NOT NULL UNIQUE,
  edad_min INT NOT NULL,
  edad_max INT NOT NULL,
  rango_edad VARCHAR(30) NOT NULL,
  mensualidad DECIMAL(10, 2) NOT NULL,
  costo_inscripcion DECIMAL(10, 2) NOT NULL,
  bloque ENUM('BABY', 'INTERMEDIO', 'MAYORES') NOT NULL,
  capacidad_referencia INT NULL,
  descripcion TEXT NULL,
  activo BOOLEAN NOT NULL DEFAULT TRUE
) ENGINE=InnoDB;

-- 3. Tabla: horario
CREATE TABLE IF NOT EXISTS horario (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  categoria_id BIGINT NOT NULL,
  dia_semana VARCHAR(80) NOT NULL,
  hora_inicio TIME NOT NULL,
  hora_fin TIME NOT NULL,
  lugar VARCHAR(120) NOT NULL DEFAULT 'Cancha Principal',
  activo BOOLEAN NOT NULL DEFAULT TRUE,
  CONSTRAINT fk_horario_categoria
    FOREIGN KEY (categoria_id) REFERENCES categoria(id)
    ON UPDATE CASCADE ON DELETE RESTRICT
) ENGINE=InnoDB;

-- 4. Tabla: alumno
CREATE TABLE IF NOT EXISTS alumno (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  nombres VARCHAR(100) NOT NULL,
  apellidos VARCHAR(100) NOT NULL,
  fecha_nacimiento DATE NOT NULL,
  documento_identidad VARCHAR(20) NOT NULL UNIQUE,
  nombre_apoderado VARCHAR(150) NOT NULL,
  telefono_apoderado VARCHAR(20) NOT NULL,
  fecha_registro DATE NOT NULL,
  activo BOOLEAN NOT NULL DEFAULT TRUE
) ENGINE=InnoDB;

-- 5. Tabla: inscripcion
CREATE TABLE IF NOT EXISTS inscripcion (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  alumno_id BIGINT NOT NULL,
  categoria_id BIGINT NOT NULL,
  fecha_inicio DATE NOT NULL,
  fecha_fin DATE NULL,
  estado ENUM('ACTIVA', 'FINALIZADA') NOT NULL DEFAULT 'ACTIVA',
  CONSTRAINT fk_inscripcion_alumno
    FOREIGN KEY (alumno_id) REFERENCES alumno(id)
    ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT fk_inscripcion_categoria
    FOREIGN KEY (categoria_id) REFERENCES categoria(id)
    ON UPDATE CASCADE ON DELETE RESTRICT
) ENGINE=InnoDB;

-- 6. Tabla: pago
CREATE TABLE IF NOT EXISTS pago (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  inscripcion_id BIGINT NOT NULL,
  concepto ENUM('INSCRIPCION', 'MENSUALIDAD') NOT NULL,
  monto DECIMAL(10, 2) NOT NULL,
  mes INT NOT NULL,
  anio INT NOT NULL,
  fecha_pago DATE NULL,
  metodo_pago ENUM('YAPE', 'PLIN', 'TRANSFERENCIA', 'EFECTIVO') NOT NULL,
  estado ENUM('PAGADO', 'PENDIENTE', 'VENCIDO') NOT NULL DEFAULT 'PAGADO',
  observacion VARCHAR(255) NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_pago_inscripcion
    FOREIGN KEY (inscripcion_id) REFERENCES inscripcion(id)
    ON UPDATE CASCADE ON DELETE RESTRICT
) ENGINE=InnoDB;

-- 7. Tabla: solicitud_clase
CREATE TABLE IF NOT EXISTS solicitud_clase (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  nombres_alumno VARCHAR(150) NOT NULL,
  categoria_id BIGINT NOT NULL,
  nombre_apoderado VARCHAR(150) NOT NULL,
  telefono VARCHAR(20) NOT NULL,
  mensaje VARCHAR(300) NULL,
  fecha_solicitud TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  estado ENUM('PENDIENTE', 'CONTACTADO', 'PROGRAMADO', 'REALIZADO', 'CANCELADO', 'NO_ASISTIO') NOT NULL DEFAULT 'PENDIENTE',
  observacion_admin VARCHAR(300) NULL,
  CONSTRAINT fk_solicitud_categoria
    FOREIGN KEY (categoria_id) REFERENCES categoria(id)
    ON UPDATE CASCADE ON DELETE RESTRICT
) ENGINE=InnoDB;

-- Índices para consultas frecuentes
CREATE INDEX idx_alumno_documento ON alumno(documento_identidad);
CREATE INDEX idx_alumno_activo ON alumno(activo);
CREATE INDEX idx_inscripcion_alumno_estado ON inscripcion(alumno_id, estado);
CREATE INDEX idx_pago_estado ON pago(estado);
CREATE INDEX idx_solicitud_estado ON solicitud_clase(estado);
