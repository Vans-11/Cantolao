-- ============================================================================
-- Datos iniciales (Seed) - cantolao_db
-- ============================================================================

USE cantolao_db;

-- Administrador por defecto (usuario: admin / contraseña: password - BCrypt hash)
-- Nota: El backend también inicializa admin / admin123 al iniciar si la tabla está vacía.
INSERT INTO administrador (username, password, nombre_completo, email, activo)
VALUES (
  'admin',
  '$2a$10$dXJ3SW6G7P50lGmMkkmwe.20cQQubK3.HZWzG3YB1tlRy.fqvM/BG',
  'Administrador Cantolao',
  'admin@cantolao.pe',
  TRUE
) ON DUPLICATE KEY UPDATE username = username;

-- Categorías iniciales según especificación
INSERT INTO categoria (nombre, edad_min, edad_max, rango_edad, mensualidad, costo_inscripcion, bloque, capacidad_referencia, descripcion, activo)
VALUES
  ('Sub-8',  6,  8,  '6–8',   120.00, 50.00, 'BABY',       10, 'Iniciación deportiva, coordinación motriz y diversión con el balón.', TRUE),
  ('Sub-10', 9,  10, '9–10',  130.00, 50.00, 'INTERMEDIO', 20, 'Fundamentos técnicos: pase, control, conducción y juego en equipo.', TRUE),
  ('Sub-12', 11, 12, '11–12', 140.00, 50.00, 'INTERMEDIO', 20, 'Desarrollo técnico-táctico y comprensión del juego colectivo.', TRUE),
  ('Sub-13', 13, 13, '13',    140.00, 50.00, 'INTERMEDIO', 20, 'Transición al fútbol 11, posicionamiento y toma de decisiones.', TRUE),
  ('Sub-14', 14, 14, '14',    150.00, 50.00, 'MAYORES',    23, 'Perfeccionamiento táctico, preparación física y competencia.', TRUE),
  ('Sub-15', 13, 15, '13–15', 150.00, 50.00, 'MAYORES',    23, 'Consolidación competitiva, estrategia de equipo y alto rendimiento.', TRUE),
  ('Sub-16', 16, 16, '16',    150.00, 50.00, 'MAYORES',    23, 'Proyección juvenil, intensidad táctica y disciplina deportiva.', TRUE)
ON DUPLICATE KEY UPDATE nombre = VALUES(nombre);

-- Horarios iniciales según especificación
INSERT INTO horario (categoria_id, dia_semana, hora_inicio, hora_fin, lugar, activo)
SELECT id, 'Lunes, miércoles y viernes', '16:00:00', '17:30:00', 'Cancha Principal', TRUE
FROM categoria WHERE nombre IN ('Sub-8', 'Sub-10', 'Sub-12', 'Sub-13');

INSERT INTO horario (categoria_id, dia_semana, hora_inicio, hora_fin, lugar, activo)
SELECT id, 'Martes y jueves', '16:00:00', '17:30:00', 'Cancha Principal', TRUE
FROM categoria WHERE nombre IN ('Sub-8', 'Sub-10', 'Sub-12', 'Sub-13');

INSERT INTO horario (categoria_id, dia_semana, hora_inicio, hora_fin, lugar, activo)
SELECT id, 'Lunes, miércoles y viernes', '17:00:00', '18:30:00', 'Cancha Principal', TRUE
FROM categoria WHERE nombre IN ('Sub-14', 'Sub-15', 'Sub-16');

-- Datos ficticios de demostración (Alumnos, Inscripciones, Pagos y Solicitudes)
INSERT INTO alumno (nombres, apellidos, fecha_nacimiento, documento_identidad, nombre_apoderado, telefono_apoderado, fecha_registro, activo)
VALUES
  ('Mateo', 'Quispe Vargas', '2019-03-14', '76123401', 'Carlos Quispe', '987654321', CURDATE(), TRUE),
  ('Thiago', 'Mendoza Ríos', '2016-07-22', '75234502', 'Lucía Ríos', '998112233', CURDATE(), TRUE),
  ('Santiago', 'Torres Paredes', '2015-01-09', '74345603', 'Jorge Torres', '945667788', CURDATE(), TRUE),
  ('Sebastián', 'Flores Castro', '2013-11-05', '73456704', 'Patricia Castro', '912334455', CURDATE(), TRUE),
  ('Adrián', 'Salazar León', '2012-06-18', '72567805', 'Miguel Salazar', '966778899', CURDATE(), TRUE),
  ('Diego', 'Rojas Chávez', '2011-09-27', '71678906', 'Rosa Chávez', '955443322', CURDATE(), TRUE),
  ('Joaquín', 'Huamán Díaz', '2010-04-12', '70789007', 'Pedro Huamán', '933221100', CURDATE(), TRUE),
  ('Nicolás', 'Ramírez Soto', '2017-08-30', '77890108', 'Elena Soto', '977889900', CURDATE(), FALSE)
ON DUPLICATE KEY UPDATE documento_identidad = VALUES(documento_identidad);
