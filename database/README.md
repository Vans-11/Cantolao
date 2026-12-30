# Base de Datos - Cantolao (`cantolao_db`)

## Archivos
- `schema.sql`: Crea la base de datos `cantolao_db` y las 7 tablas principales (`administrador`, `categoria`, `horario`, `alumno`, `inscripcion`, `pago`, `solicitud_clase`) con sus llaves foráneas e índices.
- `seed.sql`: Carga el usuario administrador por defecto (`admin` / `password`) y las categorías/horarios iniciales del documento de especificaciones.

## Ejecución en MySQL Workbench o CLI
1. Ejecuta `schema.sql`.
2. Ejecuta `seed.sql`.

> **Nota:** El backend Spring Boot también incluye `spring.jpa.hibernate.ddl-auto=update` y un `DataInitializer` para inicializar automáticamente los datos base si la base está vacía.
