package com.cantolao.backend.service;

import com.cantolao.backend.dto.AlumnoDto;
import com.cantolao.backend.entity.Alumno;
import com.cantolao.backend.exception.BusinessRuleException;
import com.cantolao.backend.exception.ResourceNotFoundException;
import com.cantolao.backend.repository.AlumnoRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.util.List;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class AlumnoService {

    private final AlumnoRepository alumnoRepository;

    public List<AlumnoDto.Response> buscar(String query) {
        return alumnoRepository.search(query).stream().map(this::toResponse).toList();
    }

    public AlumnoDto.Response obtenerPorId(Long id) {
        return toResponse(findEntity(id));
    }

    @Transactional
    public AlumnoDto.Response crear(AlumnoDto.Request request) {
        String doc = request.getDocumentoIdentidad().trim();
        alumnoRepository.findByDocumentoIdentidad(doc).ifPresent(a -> {
            throw new BusinessRuleException("Ya existe un alumno registrado con el documento " + doc);
        });

        Alumno alumno = Alumno.builder()
                .nombres(request.getNombres().trim())
                .apellidos(request.getApellidos().trim())
                .fechaNacimiento(request.getFechaNacimiento())
                .documentoIdentidad(doc)
                .nombreApoderado(request.getNombreApoderado().trim())
                .telefonoApoderado(request.getTelefonoApoderado().trim())
                .fechaRegistro(LocalDate.now())
                .activo(request.getActivo() != null ? request.getActivo() : true)
                .build();

        return toResponse(alumnoRepository.save(alumno));
    }

    @Transactional
    public AlumnoDto.Response actualizar(Long id, AlumnoDto.Request request) {
        Alumno alumno = findEntity(id);
        String doc = request.getDocumentoIdentidad().trim();
        alumnoRepository.findByDocumentoIdentidad(doc)
                .filter(a -> !a.getId().equals(id))
                .ifPresent(a -> {
                    throw new BusinessRuleException("Ya existe otro alumno con el documento " + doc);
                });

        alumno.setNombres(request.getNombres().trim());
        alumno.setApellidos(request.getApellidos().trim());
        alumno.setFechaNacimiento(request.getFechaNacimiento());
        alumno.setDocumentoIdentidad(doc);
        alumno.setNombreApoderado(request.getNombreApoderado().trim());
        alumno.setTelefonoApoderado(request.getTelefonoApoderado().trim());
        if (request.getActivo() != null) {
            alumno.setActivo(request.getActivo());
        }

        return toResponse(alumnoRepository.save(alumno));
    }

    @Transactional
    public AlumnoDto.Response cambiarEstado(Long id, boolean activo) {
        Alumno alumno = findEntity(id);
        alumno.setActivo(activo);
        return toResponse(alumnoRepository.save(alumno));
    }

    public Alumno findEntity(Long id) {
        return alumnoRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Alumno no encontrado con ID: " + id));
    }

    public AlumnoDto.Response toResponse(Alumno a) {
        return AlumnoDto.Response.builder()
                .id(a.getId())
                .nombres(a.getNombres())
                .apellidos(a.getApellidos())
                .fechaNacimiento(a.getFechaNacimiento())
                .documentoIdentidad(a.getDocumentoIdentidad())
                .nombreApoderado(a.getNombreApoderado())
                .telefonoApoderado(a.getTelefonoApoderado())
                .fechaRegistro(a.getFechaRegistro())
                .activo(a.getActivo())
                .build();
    }
}
