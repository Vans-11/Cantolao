package com.cantolao.backend.service;

import com.cantolao.backend.dto.SolicitudClaseDto;
import com.cantolao.backend.entity.Categoria;
import com.cantolao.backend.entity.SolicitudClase;
import com.cantolao.backend.entity.enums.EstadoSolicitud;
import com.cantolao.backend.exception.BusinessRuleException;
import com.cantolao.backend.exception.ResourceNotFoundException;
import com.cantolao.backend.repository.SolicitudClaseRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class SolicitudClaseService {

    private final SolicitudClaseRepository solicitudClaseRepository;
    private final CategoriaService categoriaService;

    public List<SolicitudClaseDto.Response> listarTodas() {
        return solicitudClaseRepository.findAllByOrderByFechaSolicitudDesc().stream().map(this::toResponse).toList();
    }

    @Transactional
    public SolicitudClaseDto.Response crearPublica(SolicitudClaseDto.PublicRequest request) {
        Categoria categoria = categoriaService.findEntity(request.getCategoriaId());
        if (!Boolean.TRUE.equals(categoria.getActivo())) {
            throw new BusinessRuleException("La categoría seleccionada no se encuentra disponible actualmente");
        }

        SolicitudClase solicitud = SolicitudClase.builder()
                .nombresAlumno(request.getNombresAlumno().trim())
                .categoria(categoria)
                .nombreApoderado(request.getNombreApoderado().trim())
                .telefono(request.getTelefono().trim())
                .mensaje(request.getMensaje())
                .estado(EstadoSolicitud.PENDIENTE)
                .build();

        return toResponse(solicitudClaseRepository.save(solicitud));
    }

    @Transactional
    public SolicitudClaseDto.Response actualizarEstado(Long id, SolicitudClaseDto.AdminUpdateRequest request) {
        SolicitudClase solicitud = solicitudClaseRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Solicitud no encontrada con ID: " + id));
        solicitud.setEstado(request.getEstado());
        if (request.getObservacionAdmin() != null) {
            solicitud.setObservacionAdmin(request.getObservacionAdmin());
        }
        return toResponse(solicitudClaseRepository.save(solicitud));
    }

    public SolicitudClaseDto.Response toResponse(SolicitudClase s) {
        return SolicitudClaseDto.Response.builder()
                .id(s.getId())
                .nombresAlumno(s.getNombresAlumno())
                .categoriaId(s.getCategoria().getId())
                .categoriaNombre(s.getCategoria().getNombre())
                .nombreApoderado(s.getNombreApoderado())
                .telefono(s.getTelefono())
                .mensaje(s.getMensaje())
                .fechaSolicitud(s.getFechaSolicitud())
                .estado(s.getEstado())
                .observacionAdmin(s.getObservacionAdmin())
                .build();
    }
}
