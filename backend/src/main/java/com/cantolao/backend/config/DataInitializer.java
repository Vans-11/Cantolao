package com.cantolao.backend.config;

import com.cantolao.backend.entity.*;
import com.cantolao.backend.entity.enums.*;
import com.cantolao.backend.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.LocalTime;
import java.util.List;

@Component
@RequiredArgsConstructor
public class DataInitializer implements CommandLineRunner {

    private final AdministradorRepository administradorRepository;
    private final CategoriaRepository categoriaRepository;
    private final HorarioRepository horarioRepository;
    private final AlumnoRepository alumnoRepository;
    private final InscripcionRepository inscripcionRepository;
    private final PagoRepository pagoRepository;
    private final SolicitudClaseRepository solicitudClaseRepository;
    private final PasswordEncoder passwordEncoder;

    @Override
    @Transactional
    public void run(String... args) {
        if (administradorRepository.count() == 0) {
            administradorRepository.save(Administrador.builder()
                    .username("admin")
                    .password(passwordEncoder.encode("admin123"))
                    .nombreCompleto("Administrador Cantolao")
                    .email("admin@cantolao.pe")
                    .activo(true)
                    .build());
        }

        List<Categoria> categorias;
        if (categoriaRepository.count() == 0) {
            categorias = categoriaRepository.saveAll(List.of(
                    Categoria.builder().nombre("Sub-8").edadMin(6).edadMax(8).rangoEdad("6–8")
                            .mensualidad(new BigDecimal("120.00")).costoInscripcion(new BigDecimal("50.00"))
                            .bloque(Bloque.BABY).capacidadReferencia(10)
                            .descripcion("Iniciación deportiva, coordinación motriz y diversión con el balón.").activo(true).build(),
                    Categoria.builder().nombre("Sub-10").edadMin(9).edadMax(10).rangoEdad("9–10")
                            .mensualidad(new BigDecimal("130.00")).costoInscripcion(new BigDecimal("50.00"))
                            .bloque(Bloque.INTERMEDIO).capacidadReferencia(20)
                            .descripcion("Fundamentos técnicos: pase, control, conducción y juego en equipo.").activo(true).build(),
                    Categoria.builder().nombre("Sub-12").edadMin(11).edadMax(12).rangoEdad("11–12")
                            .mensualidad(new BigDecimal("140.00")).costoInscripcion(new BigDecimal("50.00"))
                            .bloque(Bloque.INTERMEDIO).capacidadReferencia(20)
                            .descripcion("Desarrollo técnico-táctico y comprensión del juego colectivo.").activo(true).build(),
                    Categoria.builder().nombre("Sub-13").edadMin(13).edadMax(13).rangoEdad("13")
                            .mensualidad(new BigDecimal("140.00")).costoInscripcion(new BigDecimal("50.00"))
                            .bloque(Bloque.INTERMEDIO).capacidadReferencia(20)
                            .descripcion("Transición al fútbol 11, posicionamiento y toma de decisiones.").activo(true).build(),
                    Categoria.builder().nombre("Sub-14").edadMin(14).edadMax(14).rangoEdad("14")
                            .mensualidad(new BigDecimal("150.00")).costoInscripcion(new BigDecimal("50.00"))
                            .bloque(Bloque.MAYORES).capacidadReferencia(23)
                            .descripcion("Perfeccionamiento táctico, preparación física y competencia.").activo(true).build(),
                    Categoria.builder().nombre("Sub-15").edadMin(13).edadMax(15).rangoEdad("13–15")
                            .mensualidad(new BigDecimal("150.00")).costoInscripcion(new BigDecimal("50.00"))
                            .bloque(Bloque.MAYORES).capacidadReferencia(23)
                            .descripcion("Consolidación competitiva, estrategia de equipo y alto rendimiento.").activo(true).build(),
                    Categoria.builder().nombre("Sub-16").edadMin(16).edadMax(16).rangoEdad("16")
                            .mensualidad(new BigDecimal("150.00")).costoInscripcion(new BigDecimal("50.00"))
                            .bloque(Bloque.MAYORES).capacidadReferencia(23)
                            .descripcion("Proyección juvenil, intensidad táctica y disciplina deportiva.").activo(true).build()
            ));

            if (horarioRepository.count() == 0) {
                for (Categoria cat : categorias) {
                    if (cat.getBloque() == Bloque.MAYORES) {
                        horarioRepository.save(Horario.builder()
                                .categoria(cat)
                                .diaSemana("Lunes, miércoles y viernes")
                                .horaInicio(LocalTime.of(17, 0))
                                .horaFin(LocalTime.of(18, 30))
                                .lugar("Cancha Principal")
                                .activo(true)
                                .build());
                    } else {
                        horarioRepository.save(Horario.builder()
                                .categoria(cat)
                                .diaSemana("Lunes, miércoles y viernes")
                                .horaInicio(LocalTime.of(16, 0))
                                .horaFin(LocalTime.of(17, 30))
                                .lugar("Cancha Principal")
                                .activo(true)
                                .build());
                        horarioRepository.save(Horario.builder()
                                .categoria(cat)
                                .diaSemana("Martes y jueves")
                                .horaInicio(LocalTime.of(16, 0))
                                .horaFin(LocalTime.of(17, 30))
                                .lugar("Cancha Principal")
                                .activo(true)
                                .build());
                    }
                }
            }
        } else {
            categorias = categoriaRepository.findAllByOrderByEdadMinAsc();
        }

        if (alumnoRepository.count() == 0 && categorias.size() >= 7) {
            seedDemoOperativo(categorias);
        }
    }

    private void seedDemoOperativo(List<Categoria> categorias) {
        Categoria sub8 = categorias.get(0);
        Categoria sub10 = categorias.get(1);
        Categoria sub12 = categorias.get(2);
        Categoria sub13 = categorias.get(3);
        Categoria sub14 = categorias.get(4);
        Categoria sub15 = categorias.get(5);
        Categoria sub16 = categorias.get(6);

        List<Alumno> alumnos = alumnoRepository.saveAll(List.of(
                Alumno.builder().nombres("Mateo").apellidos("Quispe Vargas").fechaNacimiento(LocalDate.of(2019, 3, 14))
                        .documentoIdentidad("76123401").nombreApoderado("Carlos Quispe").telefonoApoderado("987654321")
                        .fechaRegistro(LocalDate.now().minusMonths(4)).activo(true).build(),
                Alumno.builder().nombres("Thiago").apellidos("Mendoza Ríos").fechaNacimiento(LocalDate.of(2016, 7, 22))
                        .documentoIdentidad("75234502").nombreApoderado("Lucía Ríos").telefonoApoderado("998112233")
                        .fechaRegistro(LocalDate.now().minusMonths(3)).activo(true).build(),
                Alumno.builder().nombres("Santiago").apellidos("Torres Paredes").fechaNacimiento(LocalDate.of(2015, 1, 9))
                        .documentoIdentidad("74345603").nombreApoderado("Jorge Torres").telefonoApoderado("945667788")
                        .fechaRegistro(LocalDate.now().minusMonths(5)).activo(true).build(),
                Alumno.builder().nombres("Sebastián").apellidos("Flores Castro").fechaNacimiento(LocalDate.of(2013, 11, 5))
                        .documentoIdentidad("73456704").nombreApoderado("Patricia Castro").telefonoApoderado("912334455")
                        .fechaRegistro(LocalDate.now().minusMonths(2)).activo(true).build(),
                Alumno.builder().nombres("Adrián").apellidos("Salazar León").fechaNacimiento(LocalDate.of(2012, 6, 18))
                        .documentoIdentidad("72567805").nombreApoderado("Miguel Salazar").telefonoApoderado("966778899")
                        .fechaRegistro(LocalDate.now().minusMonths(6)).activo(true).build(),
                Alumno.builder().nombres("Diego").apellidos("Rojas Chávez").fechaNacimiento(LocalDate.of(2011, 9, 27))
                        .documentoIdentidad("71678906").nombreApoderado("Rosa Chávez").telefonoApoderado("955443322")
                        .fechaRegistro(LocalDate.now().minusMonths(2)).activo(true).build(),
                Alumno.builder().nombres("Joaquín").apellidos("Huamán Díaz").fechaNacimiento(LocalDate.of(2010, 4, 12))
                        .documentoIdentidad("70789007").nombreApoderado("Pedro Huamán").telefonoApoderado("933221100")
                        .fechaRegistro(LocalDate.now().minusMonths(1)).activo(true).build(),
                Alumno.builder().nombres("Nicolás").apellidos("Ramírez Soto").fechaNacimiento(LocalDate.of(2017, 8, 30))
                        .documentoIdentidad("77890108").nombreApoderado("Elena Soto").telefonoApoderado("977889900")
                        .fechaRegistro(LocalDate.now().minusMonths(7)).activo(false).build()
        ));

        Inscripcion i1 = inscripcionRepository.save(Inscripcion.builder()
                .alumno(alumnos.get(0)).categoria(sub8)
                .fechaInicio(LocalDate.now().minusMonths(3)).estado(EstadoInscripcion.ACTIVA).build());
        Inscripcion i2 = inscripcionRepository.save(Inscripcion.builder()
                .alumno(alumnos.get(1)).categoria(sub10)
                .fechaInicio(LocalDate.now().minusMonths(2)).estado(EstadoInscripcion.ACTIVA).build());
        Inscripcion i3 = inscripcionRepository.save(Inscripcion.builder()
                .alumno(alumnos.get(2)).categoria(sub12)
                .fechaInicio(LocalDate.now().minusMonths(4)).estado(EstadoInscripcion.ACTIVA).build());
        Inscripcion i4 = inscripcionRepository.save(Inscripcion.builder()
                .alumno(alumnos.get(3)).categoria(sub13)
                .fechaInicio(LocalDate.now().minusMonths(2)).estado(EstadoInscripcion.ACTIVA).build());
        Inscripcion i5 = inscripcionRepository.save(Inscripcion.builder()
                .alumno(alumnos.get(4)).categoria(sub14)
                .fechaInicio(LocalDate.now().minusMonths(5)).estado(EstadoInscripcion.ACTIVA).build());
        Inscripcion i6 = inscripcionRepository.save(Inscripcion.builder()
                .alumno(alumnos.get(5)).categoria(sub15)
                .fechaInicio(LocalDate.now().minusMonths(1)).estado(EstadoInscripcion.ACTIVA).build());
        Inscripcion i7 = inscripcionRepository.save(Inscripcion.builder()
                .alumno(alumnos.get(6)).categoria(sub16)
                .fechaInicio(LocalDate.now().minusWeeks(3)).estado(EstadoInscripcion.ACTIVA).build());
        Inscripcion i8Hist = inscripcionRepository.save(Inscripcion.builder()
                .alumno(alumnos.get(7)).categoria(sub10)
                .fechaInicio(LocalDate.now().minusMonths(7))
                .fechaFin(LocalDate.now().minusMonths(2))
                .estado(EstadoInscripcion.FINALIZADA).build());

        int mesActual = LocalDate.now().getMonthValue();
        int anioActual = LocalDate.now().getYear();

        pagoRepository.saveAll(List.of(
                Pago.builder().inscripcion(i1).concepto(ConceptoPago.INSCRIPCION).monto(new BigDecimal("50.00"))
                        .mes(mesActual).anio(anioActual).fechaPago(LocalDate.now().minusDays(20))
                        .metodoPago(MetodoPago.YAPE).estado(EstadoPago.PAGADO).observacion("Matrícula inicial").build(),
                Pago.builder().inscripcion(i1).concepto(ConceptoPago.MENSUALIDAD).monto(new BigDecimal("120.00"))
                        .mes(mesActual).anio(anioActual).fechaPago(LocalDate.now().minusDays(15))
                        .metodoPago(MetodoPago.YAPE).estado(EstadoPago.PAGADO).build(),
                Pago.builder().inscripcion(i2).concepto(ConceptoPago.MENSUALIDAD).monto(new BigDecimal("130.00"))
                        .mes(mesActual).anio(anioActual).fechaPago(LocalDate.now().minusDays(10))
                        .metodoPago(MetodoPago.PLIN).estado(EstadoPago.PAGADO).build(),
                Pago.builder().inscripcion(i3).concepto(ConceptoPago.MENSUALIDAD).monto(new BigDecimal("140.00"))
                        .mes(mesActual).anio(anioActual).fechaPago(LocalDate.now().minusDays(8))
                        .metodoPago(MetodoPago.TRANSFERENCIA).estado(EstadoPago.PAGADO).build(),
                Pago.builder().inscripcion(i4).concepto(ConceptoPago.MENSUALIDAD).monto(new BigDecimal("140.00"))
                        .mes(mesActual).anio(anioActual)
                        .metodoPago(MetodoPago.EFECTIVO).estado(EstadoPago.PENDIENTE).observacion("Pendiente fin de mes").build(),
                Pago.builder().inscripcion(i5).concepto(ConceptoPago.MENSUALIDAD).monto(new BigDecimal("150.00"))
                        .mes(mesActual).anio(anioActual).fechaPago(LocalDate.now().minusDays(3))
                        .metodoPago(MetodoPago.YAPE).estado(EstadoPago.PAGADO).build(),
                Pago.builder().inscripcion(i6).concepto(ConceptoPago.MENSUALIDAD).monto(new BigDecimal("150.00"))
                        .mes(mesActual).anio(anioActual)
                        .metodoPago(MetodoPago.PLIN).estado(EstadoPago.VENCIDO).observacion("Recordar al apoderado").build(),
                Pago.builder().inscripcion(i7).concepto(ConceptoPago.INSCRIPCION).monto(new BigDecimal("50.00"))
                        .mes(mesActual).anio(anioActual).fechaPago(LocalDate.now().minusDays(5))
                        .metodoPago(MetodoPago.EFECTIVO).estado(EstadoPago.PAGADO).build(),
                Pago.builder().inscripcion(i8Hist).concepto(ConceptoPago.MENSUALIDAD).monto(new BigDecimal("130.00"))
                        .mes(mesActual).anio(anioActual).fechaPago(LocalDate.now().minusMonths(3))
                        .metodoPago(MetodoPago.TRANSFERENCIA).estado(EstadoPago.PAGADO).build()
        ));

        solicitudClaseRepository.saveAll(List.of(
                SolicitudClase.builder().nombresAlumno("Valentino Cruz").categoria(sub8)
                        .nombreApoderado("Andrea Cruz").telefono("981223344")
                        .mensaje("Le gustaría probar esta semana en turno tarde.")
                        .fechaSolicitud(LocalDateTime.now().minusHours(5)).estado(EstadoSolicitud.PENDIENTE).build(),
                SolicitudClase.builder().nombresAlumno("Bruno Navarro").categoria(sub10)
                        .nombreApoderado("Fernando Navarro").telefono("992334455")
                        .mensaje("Tiene experiencia previa en colegio.")
                        .fechaSolicitud(LocalDateTime.now().minusDays(1)).estado(EstadoSolicitud.PENDIENTE).build(),
                SolicitudClase.builder().nombresAlumno("Gabriel Ortega").categoria(sub12)
                        .nombreApoderado("Silvia Ortega").telefono("944556677")
                        .fechaSolicitud(LocalDateTime.now().minusDays(2)).estado(EstadoSolicitud.CONTACTADO)
                        .observacionAdmin("Se envió información por WhatsApp").build(),
                SolicitudClase.builder().nombresAlumno("Alonso Vega").categoria(sub14)
                        .nombreApoderado("Ricardo Vega").telefono("933445566")
                        .fechaSolicitud(LocalDateTime.now().minusDays(3)).estado(EstadoSolicitud.PROGRAMADO)
                        .observacionAdmin("Citado para el miércoles 17:00").build(),
                SolicitudClase.builder().nombresAlumno("Emiliano Silva").categoria(sub15)
                        .nombreApoderado("Mónica Silva").telefono("965432198")
                        .fechaSolicitud(LocalDateTime.now().minusDays(6)).estado(EstadoSolicitud.REALIZADO)
                        .observacionAdmin("Asistió a prueba, interesado en matrícula").build()
        ));
    }
}
