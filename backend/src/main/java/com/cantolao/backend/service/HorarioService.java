package com.cantolao.backend.service;

import com.cantolao.backend.dto.HorarioDto;
import com.cantolao.backend.entity.Categoria;
import com.cantolao.backend.entity.Horario;
import com.cantolao.backend.exception.BusinessRuleException;
import com.cantolao.backend.exception.ResourceNotFoundException;
import com.cantolao.backend.repository.HorarioRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class HorarioService {

    private final HorarioRepository horarioRepository;
    private final CategoriaService categoriaService;

    public List<HorarioDto.Response> listarActivosPublicos() {
        return horarioRepository.findByActivoTrueAndCategoriaActivoTrueOrderByCategoriaEdadMinAscHoraInicioAsc()
                .stream().map(this::toResponse).toList();
    }

    public List<HorarioDto.Response> listarTodos() {
        return horarioRepository.findAllByOrderByCategoriaEdadMinAscHoraInicioAsc()
                .stream().map(this::toResponse).toList();
    }

    @Transactional
    public HorarioDto.Response crear(HorarioDto.Request request) {
        if (!request.getHoraFin().isAfter(request.getHoraInicio())) {
            throw new BusinessRuleException("La hora de finalización debe ser posterior a la hora de inicio");
        }
        Categoria categoria = categoriaService.findEntity(request.getCategoriaId());

        Horario horario = Horario.builder()
                .categoria(categoria)
                .diaSemana(request.getDiaSemana().trim())
                .horaInicio(request.getHoraInicio())
                .horaFin(request.getHoraFin())
                .lugar(request.getLugar().trim())
                .activo(request.getActivo() != null ? request.getActivo() : true)
                .build();

        return toResponse(horarioRepository.save(horario));
    }

    @Transactional
    public HorarioDto.Response actualizar(Long id, HorarioDto.Request request) {
        if (!request.getHoraFin().isAfter(request.getHoraInicio())) {
            throw new BusinessRuleException("La hora de finalización debe ser posterior a la hora de inicio");
        }
        Horario horario = findEntity(id);
        Categoria categoria = categoriaService.findEntity(request.getCategoriaId());

        horario.setCategoria(categoria);
        horario.setDiaSemana(request.getDiaSemana().trim());
        horario.setHoraInicio(request.getHoraInicio());
        horario.setHoraFin(request.getHoraFin());
        horario.setLugar(request.getLugar().trim());
        if (request.getActivo() != null) {
            horario.setActivo(request.getActivo());
        }

        return toResponse(horarioRepository.save(horario));
    }

    @Transactional
    public HorarioDto.Response cambiarEstado(Long id, boolean activo) {
        Horario horario = findEntity(id);
        horario.setActivo(activo);
        return toResponse(horarioRepository.save(horario));
    }

    private Horario findEntity(Long id) {
        return horarioRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Horario no encontrado con ID: " + id));
    }

    private HorarioDto.Response toResponse(Horario h) {
        return HorarioDto.Response.builder()
                .id(h.getId())
                .categoriaId(h.getCategoria().getId())
                .categoriaNombre(h.getCategoria().getNombre())
                .bloque(h.getCategoria().getBloque().name())
                .diaSemana(h.getDiaSemana())
                .horaInicio(h.getHoraInicio())
                .horaFin(h.getHoraFin())
                .lugar(h.getLugar())
                .activo(h.getActivo())
                .build();
    }
}
