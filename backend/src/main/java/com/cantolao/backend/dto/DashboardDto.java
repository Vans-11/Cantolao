package com.cantolao.backend.dto;

import lombok.*;
import java.math.BigDecimal;
import java.util.List;

@Getter @Setter
@NoArgsConstructor @AllArgsConstructor @Builder
public class DashboardDto {
    private long totalAlumnos;
    private long alumnosActivos;
    private long alumnosInactivos;

    private long totalCategorias;
    private long categoriasActivas;
    private long categoriasInactivas;

    private long totalInscripciones;
    private long inscripcionesActivas;
    private long inscripcionesFinalizadas;

    private long totalPagos;
    private long pagosRealizados;
    private long pagosPendientes;
    private BigDecimal ingresosRegistrados;

    private long totalSolicitudes;
    private long solicitudesPendientes;
    private long solicitudesAtendidas;

    private List<AlumnoDto.Response> ultimosAlumnos;
    private List<PagoDto.Response> ultimosPagos;
    private List<SolicitudClaseDto.Response> solicitudesRecientes;
}
