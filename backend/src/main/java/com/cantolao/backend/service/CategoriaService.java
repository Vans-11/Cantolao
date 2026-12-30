package com.cantolao.backend.service;

import com.cantolao.backend.dto.CategoriaDto;
import com.cantolao.backend.entity.Categoria;
import com.cantolao.backend.exception.BusinessRuleException;
import com.cantolao.backend.exception.ResourceNotFoundException;
import com.cantolao.backend.repository.CategoriaRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class CategoriaService {

    private final CategoriaRepository categoriaRepository;

    public List<CategoriaDto.Response> listarActivas() {
        return categoriaRepository.findByActivoTrueOrderByEdadMinAsc()
                .stream().map(this::toResponse).toList();
    }

    public List<CategoriaDto.Response> listarTodas() {
        return categoriaRepository.findAllByOrderByEdadMinAsc()
                .stream().map(this::toResponse).toList();
    }

    public CategoriaDto.Response obtenerPorId(Long id) {
        return toResponse(findEntity(id));
    }

    @Transactional
    public CategoriaDto.Response crear(CategoriaDto.Request request) {
        if (request.getEdadMin() > request.getEdadMax()) {
            throw new BusinessRuleException("La edad mínima no puede ser mayor que la edad máxima");
        }
        categoriaRepository.findByNombreIgnoreCase(request.getNombre().trim())
                .ifPresent(c -> {
                    throw new BusinessRuleException("Ya existe una categoría con el nombre " + request.getNombre());
                });

        Categoria categoria = Categoria.builder()
                .nombre(request.getNombre().trim())
                .edadMin(request.getEdadMin())
                .edadMax(request.getEdadMax())
                .rangoEdad(request.getRangoEdad().trim())
                .mensualidad(request.getMensualidad())
                .costoInscripcion(request.getCostoInscripcion())
                .bloque(request.getBloque())
                .capacidadReferencia(request.getCapacidadReferencia())
                .descripcion(request.getDescripcion())
                .activo(request.getActivo() != null ? request.getActivo() : true)
                .build();

        return toResponse(categoriaRepository.save(categoria));
    }

    @Transactional
    public CategoriaDto.Response actualizar(Long id, CategoriaDto.Request request) {
        if (request.getEdadMin() > request.getEdadMax()) {
            throw new BusinessRuleException("La edad mínima no puede ser mayor que la edad máxima");
        }
        Categoria categoria = findEntity(id);
        categoriaRepository.findByNombreIgnoreCase(request.getNombre().trim())
                .filter(c -> !c.getId().equals(id))
                .ifPresent(c -> {
                    throw new BusinessRuleException("Ya existe otra categoría con el nombre " + request.getNombre());
                });

        categoria.setNombre(request.getNombre().trim());
        categoria.setEdadMin(request.getEdadMin());
        categoria.setEdadMax(request.getEdadMax());
        categoria.setRangoEdad(request.getRangoEdad().trim());
        categoria.setMensualidad(request.getMensualidad());
        categoria.setCostoInscripcion(request.getCostoInscripcion());
        categoria.setBloque(request.getBloque());
        categoria.setCapacidadReferencia(request.getCapacidadReferencia());
        categoria.setDescripcion(request.getDescripcion());
        if (request.getActivo() != null) {
            categoria.setActivo(request.getActivo());
        }

        return toResponse(categoriaRepository.save(categoria));
    }

    @Transactional
    public CategoriaDto.Response cambiarEstado(Long id, boolean activo) {
        Categoria categoria = findEntity(id);
        categoria.setActivo(activo);
        return toResponse(categoriaRepository.save(categoria));
    }

    public Categoria findEntity(Long id) {
        return categoriaRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Categoría no encontrada con ID: " + id));
    }

    public CategoriaDto.Response toResponse(Categoria c) {
        return CategoriaDto.Response.builder()
                .id(c.getId())
                .nombre(c.getNombre())
                .edadMin(c.getEdadMin())
                .edadMax(c.getEdadMax())
                .rangoEdad(c.getRangoEdad())
                .mensualidad(c.getMensualidad())
                .costoInscripcion(c.getCostoInscripcion())
                .bloque(c.getBloque())
                .capacidadReferencia(c.getCapacidadReferencia())
                .descripcion(c.getDescripcion())
                .activo(c.getActivo())
                .build();
    }
}
