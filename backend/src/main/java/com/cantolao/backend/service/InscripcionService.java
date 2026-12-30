package com.cantolao.backend.service;

import com.cantolao.backend.dto.InscripcionDto;
import com.cantolao.backend.entity.Alumno;
import com.cantolao.backend.entity.Categoria;
import com.cantolao.backend.entity.Inscripcion;
import com.cantolao.backend.entity.enums.EstadoInscripcion;
import com.cantolao.backend.exception.BusinessRuleException;
import com.cantolao.backend.exception.ResourceNotFoundException;
import com.cantolao.backend.repository.InscripcionRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.util.List;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class InscripcionService {

    private final InscripcionRepository inscripcionRepository;
    private final AlumnoService alumnoService;
    private final CategoriaService categoriaService;

    public List<InscripcionDto.Response> listarTodas() {
        return inscripcionRepository.findAllByOrderByIdDesc().stream().map(this::toResponse).toList();
    }

    public List<InscripcionDto.Response> listarPorAlumno(Long alumnoId) {
        return inscripcionRepository.findByAlumnoIdOrderByIdDesc(alumnoId).stream().map(this::toResponse).toList();
    }

    @Transactional
    public InscripcionDto.Response crear(InscripcionDto.Request request) {
        Alumno alumno = alumnoService.findEntity(request.getAlumnoId());
        if (!Boolean.TRUE.equals(alumno.getActivo())) {
            throw new BusinessRuleException("No se puede inscribir a un alumno inactivo");
        }
        Categoria categoria = categoriaService.findEntity(request.getCategoriaId());
        if (!Boolean.TRUE.equals(categoria.getActivo())) {
            throw new BusinessRuleException("No se puede inscribir en una categoría inactiva");
        }

        EstadoInscripcion estado = request.getEstado() != null ? request.getEstado() : EstadoInscripcion.ACTIVA;
        if (estado == EstadoInscripcion.ACTIVA
                && inscripcionRepository.existsByAlumnoIdAndEstado(alumno.getId(), EstadoInscripcion.ACTIVA)) {
            throw new BusinessRuleException("El alumno ya tiene una inscripción activa. Finalízala antes de crear otra.");
        }

        Inscripcion inscripcion = Inscripcion.builder()
                .alumno(alumno)
                .categoria(categoria)
                .fechaInicio(request.getFechaInicio())
                .fechaFin(request.getFechaFin())
                .estado(estado)
                .build();

        return toResponse(inscripcionRepository.save(inscripcion));
    }

    @Transactional
    public InscripcionDto.Response actualizar(Long id, InscripcionDto.Request request) {
        Inscripcion inscripcion = findEntity(id);
        Alumno alumno = alumnoService.findEntity(request.getAlumnoId());
        Categoria categoria = categoriaService.findEntity(request.getCategoriaId());

        EstadoInscripcion nuevoEstado = request.getEstado() != null ? request.getEstado() : inscripcion.getEstado();
        if (nuevoEstado == EstadoInscripcion.ACTIVA
                && inscripcionRepository.existsByAlumnoIdAndEstadoAndIdNot(alumno.getId(), EstadoInscripcion.ACTIVA, id)) {
            throw new BusinessRuleException("El alumno ya tiene otra inscripción activa.");
        }

        inscripcion.setAlumno(alumno);
        inscripcion.setCategoria(categoria);
        inscripcion.setFechaInicio(request.getFechaInicio());
        inscripcion.setFechaFin(request.getFechaFin());
        inscripcion.setEstado(nuevoEstado);

        return toResponse(inscripcionRepository.save(inscripcion));
    }

    @Transactional
    public InscripcionDto.Response finalizar(Long id) {
        Inscripcion inscripcion = findEntity(id);
        inscripcion.setEstado(EstadoInscripcion.FINALIZADA);
        if (inscripcion.getFechaFin() == null) {
            inscripcion.setFechaFin(LocalDate.now());
        }
        return toResponse(inscripcionRepository.save(inscripcion));
    }

    public Inscripcion findEntity(Long id) {
        return inscripcionRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Inscripción no encontrada con ID: " + id));
    }

    public InscripcionDto.Response toResponse(Inscripcion i) {
        return InscripcionDto.Response.builder()
                .id(i.getId())
                .alumnoId(i.getAlumno().getId())
                .alumnoNombreCompleto(i.getAlumno().getNombres() + " " + i.getAlumno().getApellidos())
                .alumnoDocumento(i.getAlumno().getDocumentoIdentidad())
                .categoriaId(i.getCategoria().getId())
                .categoriaNombre(i.getCategoria().getNombre())
                .fechaInicio(i.getFechaInicio())
                .fechaFin(i.getFechaFin())
                .estado(i.getEstado())
                .build();
    }
}
