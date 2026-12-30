package com.cantolao.backend.service;

import com.cantolao.backend.dto.DashboardDto;
import com.cantolao.backend.entity.enums.EstadoInscripcion;
import com.cantolao.backend.entity.enums.EstadoPago;
import com.cantolao.backend.entity.enums.EstadoSolicitud;
import com.cantolao.backend.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class DashboardService {

    private final AlumnoRepository alumnoRepository;
    private final CategoriaRepository categoriaRepository;
    private final InscripcionRepository inscripcionRepository;
    private final PagoRepository pagoRepository;
    private final SolicitudClaseRepository solicitudClaseRepository;

    private final AlumnoService alumnoService;
    private final PagoService pagoService;
    private final SolicitudClaseService solicitudClaseService;

    public DashboardDto obtenerResumen() {
        long totalAlumnos = alumnoRepository.count();
        long alumnosActivos = alumnoRepository.countByActivo(true);
        long alumnosInactivos = alumnoRepository.countByActivo(false);

        long totalCategorias = categoriaRepository.count();
        long categoriasActivas = categoriaRepository.countByActivo(true);
        long categoriasInactivas = categoriaRepository.countByActivo(false);

        long totalInscripciones = inscripcionRepository.count();
        long inscripcionesActivas = inscripcionRepository.countByEstado(EstadoInscripcion.ACTIVA);
        long inscripcionesFinalizadas = inscripcionRepository.countByEstado(EstadoInscripcion.FINALIZADA);

        long totalPagos = pagoRepository.count();
        long pagosRealizados = pagoRepository.countByEstado(EstadoPago.PAGADO);
        long pagosPendientes = pagoRepository.countByEstado(EstadoPago.PENDIENTE) + pagoRepository.countByEstado(EstadoPago.VENCIDO);

        long totalSolicitudes = solicitudClaseRepository.count();
        long solicitudesPendientes = solicitudClaseRepository.countByEstado(EstadoSolicitud.PENDIENTE);
        long solicitudesAtendidas = solicitudClaseRepository.countByEstadoNot(EstadoSolicitud.PENDIENTE);

        return DashboardDto.builder()
                .totalAlumnos(totalAlumnos)
                .alumnosActivos(alumnosActivos)
                .alumnosInactivos(alumnosInactivos)
                .totalCategorias(totalCategorias)
                .categoriasActivas(categoriasActivas)
                .categoriasInactivas(categoriasInactivas)
                .totalInscripciones(totalInscripciones)
                .inscripcionesActivas(inscripcionesActivas)
                .inscripcionesFinalizadas(inscripcionesFinalizadas)
                .totalPagos(totalPagos)
                .pagosRealizados(pagosRealizados)
                .pagosPendientes(pagosPendientes)
                .ingresosRegistrados(pagoRepository.sumTotalIngresosPagados())
                .totalSolicitudes(totalSolicitudes)
                .solicitudesPendientes(solicitudesPendientes)
                .solicitudesAtendidas(solicitudesAtendidas)
                .ultimosAlumnos(alumnoRepository.findTop5ByOrderByIdDesc().stream().map(alumnoService::toResponse).toList())
                .ultimosPagos(pagoRepository.findTop5ByOrderByIdDesc().stream().map(pagoService::toResponse).toList())
                .solicitudesRecientes(solicitudClaseRepository.findTop5ByOrderByFechaSolicitudDesc().stream().map(solicitudClaseService::toResponse).toList())
                .build();
    }
}
