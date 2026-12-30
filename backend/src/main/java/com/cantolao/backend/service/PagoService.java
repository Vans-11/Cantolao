package com.cantolao.backend.service;

import com.cantolao.backend.dto.PagoDto;
import com.cantolao.backend.entity.Inscripcion;
import com.cantolao.backend.entity.Pago;
import com.cantolao.backend.entity.enums.EstadoPago;
import com.cantolao.backend.exception.ResourceNotFoundException;
import com.cantolao.backend.repository.PagoRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.util.List;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class PagoService {

    private final PagoRepository pagoRepository;
    private final InscripcionService inscripcionService;

    public List<PagoDto.Response> listarTodos() {
        return pagoRepository.findAllByOrderByIdDesc().stream().map(this::toResponse).toList();
    }

    public List<PagoDto.Response> listarPorInscripcion(Long inscripcionId) {
        return pagoRepository.findByInscripcionIdOrderByIdDesc(inscripcionId).stream().map(this::toResponse).toList();
    }

    public List<PagoDto.Response> listarPorAlumno(Long alumnoId) {
        return pagoRepository.findByInscripcionAlumnoIdOrderByIdDesc(alumnoId).stream().map(this::toResponse).toList();
    }

    @Transactional
    public PagoDto.Response crear(PagoDto.Request request) {
        Inscripcion inscripcion = inscripcionService.findEntity(request.getInscripcionId());
        EstadoPago estado = request.getEstado() != null ? request.getEstado() : EstadoPago.PAGADO;
        LocalDate fechaPago = request.getFechaPago();
        if (estado == EstadoPago.PAGADO && fechaPago == null) {
            fechaPago = LocalDate.now();
        }

        Pago pago = Pago.builder()
                .inscripcion(inscripcion)
                .concepto(request.getConcepto())
                .monto(request.getMonto())
                .mes(request.getMes())
                .anio(request.getAnio())
                .fechaPago(fechaPago)
                .metodoPago(request.getMetodoPago())
                .estado(estado)
                .observacion(request.getObservacion())
                .build();

        return toResponse(pagoRepository.save(pago));
    }

    @Transactional
    public PagoDto.Response actualizarEstado(Long id, EstadoPago estado, String observacion) {
        Pago pago = pagoRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Pago no encontrado con ID: " + id));
        pago.setEstado(estado);
        if (estado == EstadoPago.PAGADO && pago.getFechaPago() == null) {
            pago.setFechaPago(LocalDate.now());
        }
        if (observacion != null) {
            pago.setObservacion(observacion);
        }
        return toResponse(pagoRepository.save(pago));
    }

    public PagoDto.Response toResponse(Pago p) {
        return PagoDto.Response.builder()
                .id(p.getId())
                .inscripcionId(p.getInscripcion().getId())
                .alumnoId(p.getInscripcion().getAlumno().getId())
                .alumnoNombreCompleto(p.getInscripcion().getAlumno().getNombres() + " " + p.getInscripcion().getAlumno().getApellidos())
                .categoriaNombre(p.getInscripcion().getCategoria().getNombre())
                .concepto(p.getConcepto())
                .monto(p.getMonto())
                .mes(p.getMes())
                .anio(p.getAnio())
                .fechaPago(p.getFechaPago())
                .metodoPago(p.getMetodoPago())
                .estado(p.getEstado())
                .observacion(p.getObservacion())
                .createdAt(p.getCreatedAt())
                .build();
    }
}
